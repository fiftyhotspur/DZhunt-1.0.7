const ROOM_PREFIX = 'qahwa-hunt-v1-';

export function generateRoomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 5; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

/**
 * Zero-backend WebRTC multiplayer using PeerJS.
 * Host owns the room peer ID `${ROOM_PREFIX}${roomCode}` and relays state to up to 3 guests.
 */
export class PeerNetwork {
  constructor({ onStatus, onGuestJoin, onGuestLeave, onMessage, onConnectedToHost, onDisconnected }) {
    this.onStatus = onStatus || (() => {});
    this.onGuestJoin = onGuestJoin || (() => {});
    this.onGuestLeave = onGuestLeave || (() => {});
    this.onMessage = onMessage || (() => {});
    this.onConnectedToHost = onConnectedToHost || (() => {});
    this.onDisconnected = onDisconnected || (() => {});

    this.peer = null;
    this.isHost = false;
    this.roomCode = null;
    this.peerId = null;
    this.hostConn = null;
    this.connections = new Map(); // peerId -> DataConnection (host only)
  }

  host(roomCode = generateRoomCode()) {
    this.destroy();
    this.isHost = true;
    this.roomCode = roomCode.toUpperCase();
    const id = `${ROOM_PREFIX}${this.roomCode}`;

    this.onStatus('Opening room…');
    return new Promise((resolve, reject) => {
      this.peer = new window.Peer(id, {
        debug: 0,
      });

      this.peer.on('open', (myId) => {
        this.peerId = myId;
        this.onStatus(`Room ${this.roomCode} is open!`);
        resolve({ roomCode: this.roomCode, peerId: myId });
      });

      this.peer.on('connection', (conn) => {
        if (this.connections.size >= 7) {
          conn.on('open', () => {
            conn.send({ type: 'room_full' });
            setTimeout(() => conn.close(), 150);
          });
          return;
        }
        conn.on('open', () => {
          this.connections.set(conn.peer, conn);
          this.onGuestJoin(conn.peer);
        });
        conn.on('data', (data) => {
          this.onMessage(conn.peer, data);
        });
        conn.on('close', () => {
          this.connections.delete(conn.peer);
          this.onGuestLeave(conn.peer);
        });
        conn.on('error', () => {
          this.connections.delete(conn.peer);
          this.onGuestLeave(conn.peer);
        });
      });

      this.peer.on('error', (err) => {
        const msg =
          err?.type === 'unavailable-id'
            ? 'Room code already in use — try again!'
            : `Connection error: ${err?.type || err?.message || 'unknown'}`;
        this.onStatus(msg, true);
        reject(new Error(msg));
      });
    });
  }

  join(roomCode) {
    this.destroy();
    this.isHost = false;
    this.roomCode = roomCode.toUpperCase().trim();
    const hostId = `${ROOM_PREFIX}${this.roomCode}`;

    this.onStatus(`Joining room ${this.roomCode}…`);
    return new Promise((resolve, reject) => {
      let settled = false;
      this.peer = new window.Peer(undefined, { debug: 0 });

      this.peer.on('open', (myId) => {
        this.peerId = myId;
        const conn = this.peer.connect(hostId, { reliable: true });
        this.hostConn = conn;

        const timer = setTimeout(() => {
          if (!settled) {
            settled = true;
            const msg = 'Could not reach room host. Check the code.';
            this.onStatus(msg, true);
            reject(new Error(msg));
          }
        }, 9000);

        conn.on('open', () => {
          clearTimeout(timer);
          if (!settled) {
            settled = true;
            this.onStatus('Connected to host!');
            this.onConnectedToHost(myId);
            resolve({ roomCode: this.roomCode, peerId: myId });
          }
        });

        conn.on('data', (data) => {
          if (data?.type === 'room_full') {
            this.onStatus('Room is full (8/8 players).', true);
            this.destroy();
            return;
          }
          this.onMessage('host', data);
        });

        conn.on('close', () => {
          this.onStatus('Disconnected from host.', true);
          this.onDisconnected();
        });

        conn.on('error', () => {
          clearTimeout(timer);
          if (!settled) {
            settled = true;
            const msg = 'Connection failed. Try again.';
            this.onStatus(msg, true);
            reject(new Error(msg));
          }
        });
      });

      this.peer.on('error', (err) => {
        if (!settled) {
          settled = true;
          const msg =
            err?.type === 'peer-unavailable'
              ? `Room ${this.roomCode} not found.`
              : `Network error: ${err?.type || err?.message || 'unknown'}`;
          this.onStatus(msg, true);
          reject(new Error(msg));
        }
      });
    });
  }

  sendToHost(msg) {
    if (!this.isHost && this.hostConn && this.hostConn.open) {
      this.hostConn.send(msg);
    }
  }

  sendToPeer(peerId, msg) {
    const conn = this.connections.get(peerId);
    if (conn && conn.open) {
      conn.send(msg);
    }
  }

  broadcast(msg) {
    if (!this.isHost) return;
    for (const conn of this.connections.values()) {
      if (conn.open) conn.send(msg);
    }
  }

  destroy() {
    for (const conn of this.connections.values()) {
      try { conn.close(); } catch {}
    }
    this.connections.clear();
    if (this.hostConn) {
      try { this.hostConn.close(); } catch {}
      this.hostConn = null;
    }
    if (this.peer) {
      try { this.peer.destroy(); } catch {}
      this.peer = null;
    }
    this.isHost = false;
    this.roomCode = null;
    this.peerId = null;
  }
}
