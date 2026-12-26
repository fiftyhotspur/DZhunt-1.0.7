import * as THREE from 'three';
import { CHARACTERS, getCharacter } from './characters.js';
import { buildMap } from './map.js';
import {
  createPropMesh,
  createCharacterMesh,
  createHunterRifleMesh,
  createNameplateSprite,
  disposeObject,
  PROP_DEFS,
} from './props.js';
import { PeerNetwork } from './net.js';
import { sfx } from './audio.js';

const HIDE_DURATION = 25;
const HUNT_DURATION = 120;
const PLAYER_RADIUS = 0.42;
const GRAVITY = 22;

// ---------- DOM Elements ----------
const canvas = document.getElementById('game-canvas');
const menuOverlay = document.getElementById('menu-overlay');
const charGrid = document.getElementById('character-grid');
const customCharBtn = document.getElementById('custom-char-btn');
const customCharFields = document.getElementById('custom-char-fields');
const customNameInput = document.getElementById('custom-name-input');
const colorSwatches = document.getElementById('color-swatches');
const entryControls = document.getElementById('entry-controls');
const lobbyPanel = document.getElementById('lobby-panel');
const createRoomBtn = document.getElementById('create-room-btn');
const joinRoomBtn = document.getElementById('join-room-btn');
const roomCodeInput = document.getElementById('room-code-input');
const soloBtn = document.getElementById('solo-btn');
const netStatus = document.getElementById('net-status');
const roomCodeValue = document.getElementById('room-code-value');
const copyLinkBtn = document.getElementById('copy-link-btn');
const lobbyCount = document.getElementById('lobby-count');
const lobbyPlayers = document.getElementById('lobby-players');
const lobbyHint = document.getElementById('lobby-hint');
const lobbyLeaveBtn = document.getElementById('lobby-leave-btn');
const startGameBtn = document.getElementById('start-game-btn');
const hpPenaltyToggle = document.getElementById('hp-penalty-toggle');
const twoHuntersToggle = document.getElementById('two-hunters-toggle');
const disableRudeTauntToggle = document.getElementById('disable-rude-taunt-toggle');
const tauntParticlesToggle = document.getElementById('taunt-particles-toggle');
const disablePropSprintToggle = document.getElementById('disable-prop-sprint-toggle');
const roundsPicker = document.getElementById('rounds-picker');
const prepSlider = document.getElementById('prep-slider');
const prepSliderVal = document.getElementById('prep-slider-val');
const autoTauntSlider = document.getElementById('auto-taunt-slider');
const autoTauntSliderVal = document.getElementById('auto-taunt-slider-val');
const tauntCooldownSlider = document.getElementById('taunt-cooldown-slider');
const tauntCooldownSliderVal = document.getElementById('taunt-cooldown-slider-val');
const ammoSlider = document.getElementById('ammo-slider');
const ammoSliderVal = document.getElementById('ammo-slider-val');
const reloadSlider = document.getElementById('reload-slider');
const reloadSliderVal = document.getElementById('reload-slider-val');
const entryMapPicker = document.getElementById('entry-map-picker');
const lobbyMapPicker = document.getElementById('lobby-map-picker');
const spectatorBar = document.getElementById('spectator-bar');
const specPrevBtn = document.getElementById('spec-prev-btn');
const specNextBtn = document.getElementById('spec-next-btn');
const specAvatar = document.getElementById('spec-avatar');
const specName = document.getElementById('spec-name');

const hud = document.getElementById('hud');
const hudRoster = document.getElementById('hud-roster');
const phasePill = document.getElementById('phase-pill');
const timerDisplay = document.getElementById('timer-display');
const roundChip = document.getElementById('round-chip');
const autoTauntChip = document.getElementById('auto-taunt-chip');
const roleBadge = document.getElementById('role-badge');
const hunterHpPill = document.getElementById('hunter-hp-pill');
const hunterHpFill = document.getElementById('hunter-hp-fill');
const hunterHpVal = document.getElementById('hunter-hp-val');
const hunterAmmoPill = document.getElementById('hunter-ammo-pill');
const hunterAmmoVal = document.getElementById('hunter-ammo-val');
const musicBtn = document.getElementById('music-btn');
const muteBtn = document.getElementById('mute-btn');
const menuMusicBtn = document.getElementById('menu-music-btn');
const menuMuteBtn = document.getElementById('menu-mute-btn');
const leaveBtn = document.getElementById('leave-btn');
const tagFeed = document.getElementById('tag-feed');
const crosshair = document.getElementById('crosshair');
const promptPill = document.getElementById('prompt-pill');
const controlsStrip = document.getElementById('controls-strip');
const tauntBtn = document.getElementById('taunt-btn');
const hangBtn = document.getElementById('hang-btn');
const tauntSoundBar = document.getElementById('taunt-sound-bar');
const lockChip = document.getElementById('lock-chip');
const pointerHint = document.getElementById('pointer-hint');
const damageFlash = document.getElementById('damage-flash');

const blindfoldOverlay = document.getElementById('blindfold-overlay');
const blindfoldCountdown = document.getElementById('blindfold-countdown');

const roundEndOverlay = document.getElementById('round-end-overlay');
const deathOverlay = document.getElementById('death-overlay');
const deathEyebrow = document.getElementById('death-eyebrow');
const deathVictimAvatar = document.getElementById('death-victim-avatar');
const deathTitle = document.getElementById('death-title');
const deathKillerRow = document.getElementById('death-killer-row');
const deathKillerAvatar = document.getElementById('death-killer-avatar');
const deathKillerText = document.getElementById('death-killer-text');
const deathSub = document.getElementById('death-sub');
const finalKillOverlay = document.getElementById('final-kill-overlay');
const fkHunterAvatar = document.getElementById('fk-hunter-avatar');
const fkHunterName = document.getElementById('fk-hunter-name');
const fkVictimAvatar = document.getElementById('fk-victim-avatar');
const fkVictimName = document.getElementById('fk-victim-name');
const roundEndEyebrow = document.getElementById('round-end-eyebrow');
const roundEndTitle = document.getElementById('round-end-title');
const roundEndSub = document.getElementById('round-end-sub');
const scoreboardEl = document.getElementById('scoreboard');
const nextRoundBtn = document.getElementById('next-round-btn');
const viewPodiumBtn = document.getElementById('view-podium-btn');
const backLobbyBtn = document.getElementById('back-lobby-btn');
const podiumOverlay = document.getElementById('podium-overlay');
const podiumStage = document.getElementById('podium-stage');
const podiumRest = document.getElementById('podium-rest');
const newMatchBtn = document.getElementById('new-match-btn');
const podiumLobbyBtn = document.getElementById('podium-lobby-btn');

// ---------- Three.js Scene Setup ----------
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9bd2f0);
scene.fog = new THREE.Fog(0xeadbc2, 28, 62);

const camera = new THREE.PerspectiveCamera(
  68,
  window.innerWidth / window.innerHeight,
  0.1,
  120
);
scene.add(camera);

// First-person Hunter Rifle Viewmodel attached to camera
const fpRifle = createHunterRifleMesh();
fpRifle.position.set(0.32, -0.26, -0.44);
fpRifle.visible = false;
camera.add(fpRifle);

// Bright muzzle flash sphere attached to the rifle tip
const fpMuzzleFlash = new THREE.Mesh(
  new THREE.SphereGeometry(0.11, 8, 8),
  new THREE.MeshBasicMaterial({ color: 0xffe484, transparent: true, opacity: 0.95 })
);
fpMuzzleFlash.position.set(0, 0.032, -0.88);
fpMuzzleFlash.visible = false;
fpRifle.add(fpMuzzleFlash);
let muzzleFlashTimer = 0;

// Warm Mediterranean sunlight
const hemiLight = new THREE.HemisphereLight(0xdff0ff, 0xd8a878, 0.92);
scene.add(hemiLight);

const sun = new THREE.DirectionalLight(0xfff0d2, 1.55);
sun.position.set(18, 28, 14);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.near = 2;
sun.shadow.camera.far = 75;
sun.shadow.camera.left = -28;
sun.shadow.camera.right = 28;
sun.shadow.camera.top = 28;
sun.shadow.camera.bottom = -28;
sun.shadow.bias = -0.0005;
scene.add(sun);

let map = buildMap(scene, 'street', Math.floor(Math.random() * 1000000));

// Decorative background sky sun glow
const sunDisc = new THREE.Mesh(
  new THREE.SphereGeometry(2.6, 16, 16),
  new THREE.MeshBasicMaterial({ color: 0xffe9a6 })
);
sunDisc.position.set(36, 40, -32);
scene.add(sunDisc);

// Particles, tracer bullets & laser beam pool
const particles = [];
const beams = [];
const tracers = [];

function spawnBurst(pos, color = 0xffc857, count = 16) {
  const geo = new THREE.SphereGeometry(0.1, 6, 6);
  const mat = new THREE.MeshBasicMaterial({ color });
  for (let i = 0; i < count; i++) {
    const m = new THREE.Mesh(geo, mat);
    m.position.copy(pos);
    const angle = Math.random() * Math.PI * 2;
    const speed = 1.6 + Math.random() * 3.8;
    scene.add(m);
    particles.push({
      mesh: m,
      vel: new THREE.Vector3(
        Math.cos(angle) * speed,
        2.2 + Math.random() * 3.5,
        Math.sin(angle) * speed
      ),
      life: 0.65 + Math.random() * 0.35,
    });
  }
}

function spawnBeam(from, to, color = 0xffcf5c) {
  const geo = new THREE.BufferGeometry().setFromPoints([from, to]);
  const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.95 });
  const line = new THREE.Line(geo, mat);
  scene.add(line);
  beams.push({ line, life: 0.16 });

  // Fast glowing brass bullet flying straight out of the rifle muzzle to target!
  const bullet = new THREE.Mesh(
    new THREE.SphereGeometry(0.06, 6, 6),
    new THREE.MeshBasicMaterial({ color: 0xffe885 })
  );
  bullet.position.copy(from);
  scene.add(bullet);
  tracers.push({
    mesh: bullet,
    from: from.clone(),
    to: to.clone(),
    t: 0,
    duration: Math.max(0.06, Math.min(0.2, from.distanceTo(to) / 90)),
  });
}

function getLocalRifleMuzzleWorld() {
  camera.updateMatrixWorld(true);
  const v = new THREE.Vector3(0, 0.032, -0.88);
  fpRifle.localToWorld(v);
  return v;
}

// ---------- Game State ----------
const state = {
  mode: 'menu', // 'menu' | 'lobby' | 'solo' | 'online'
  selectedCharId: CHARACTERS[0].id,
  customName: localStorage.getItem('qahwa_custom_name') || '',
  customColor: localStorage.getItem('qahwa_custom_color') || '#c85a32',
  localId: 'local',
  isHost: false,
  phase: 'lobby', // 'lobby' | 'hiding' | 'hunting' | 'round_end'
  round: 1,
  phaseTimeLeft: HIDE_DURATION,
  hunterIndex: 0,
  winner: null,
  lastTickSec: -1,
  lastFeverTauntSec: -1,
  hpPenaltyEnabled: true,
  twoHuntersEnabled: false,
  disableRudeTaunt: false,
  tauntParticles: true,
  disablePropSprint: false,
  totalRounds: 3, // 0 = endless
  prepTime: HIDE_DURATION,
  autoTauntInterval: 0, // 0 = OFF, 1..60 seconds
  autoTauntAccum: 0,
  tauntCooldownTime: 6, // 0..30 seconds
  maxAmmo: 50,
  reloadTime: 0.5,
  hunterHp: 100,
  mapId: 'street',
  mapSeed: Math.floor(Math.random() * 1000000),
  players: new Map(), // id -> { id, charId, customName, customColor, role, alive, score, x, y, z, yaw, propType, propColor, locked }
};

function charOf(player) {
  return getCharacter(player?.charId, player?.customName, player?.customColor);
}

function isFeverActive() {
  return state.mode === 'online' && state.phase === 'hunting' && state.phaseTimeLeft <= 30 && state.phaseTimeLeft > 0;
}

function switchMap(mapId, forceSeed = null) {
  const seed = forceSeed !== null ? forceSeed : state.mapSeed;
  if (state.mapId === mapId && state.mapSeed === seed && map?.group) return;
  if (map?.group) scene.remove(map.group);
  state.mapId = mapId;
  state.mapSeed = seed;
  map = buildMap(scene, mapId, seed);
  sfx.setAmbienceMode(mapId);
  document.querySelectorAll('.map-chip[data-map]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.map === mapId);
  });
}

// Local player physics/camera state
const local = {
  pos: new THREE.Vector3(0, 0, 10),
  velY: 0,
  grounded: true,
  yaw: 0,
  pitch: 0.14,
  propYaw: 0,
  propType: null,
  propColor: null,
  locked: false,
  hanging: false,
  freeCam: false,
  freeCamPos: new THREE.Vector3(),
  shootCooldown: 0,
  ammo: 50,
  tauntCooldown: 0,
  emoteCooldown: 0,
  rifleRecoil: 0,
  spectateId: null,
  stepTimer: 0,
  orbitDist: 4.4,
  aimedWorldProp: null,
  localAvatar: null,
  localAvatarKey: '',
};

const keys = {};
let isPointerLocked = false;
let isDragging = false;
let isLeftMouseHeld = false;
let lastMouseX = 0;
let lastMouseY = 0;

// ---------- Networking ----------
const net = new PeerNetwork({
  onStatus: (msg, isErr) => setNetStatus(msg, isErr),
  onGuestJoin: (peerId) => {
    // Wait for guest 'hello' with their chosen character
    net.sendToPeer(peerId, { type: 'welcome', snapshot: buildLobbySnapshot() });
  },
  onGuestLeave: (peerId) => {
    state.players.delete(peerId);
    removeRemoteVisuals(peerId);
    broadcastState();
    renderLobby();
    renderHudRoster();
    if (state.phase === 'hunting') checkRoundWinCondition();
  },
  onConnectedToHost: (myId) => {
    state.localId = myId;
    state.isHost = false;
    state.mode = 'online';
    net.sendToHost({
      type: 'hello',
      charId: state.selectedCharId,
      customName: state.customName,
      customColor: state.customColor,
    });
    openLobbyUI();
  },
  onDisconnected: () => {
    leaveToMenu('Disconnected from host.');
  },
  onMessage: (fromId, msg) => handleNetMessage(fromId, msg),
});

function setNetStatus(msg, isErr = false) {
  netStatus.textContent = msg || '';
  netStatus.classList.toggle('error', Boolean(isErr));
}

function getTakenCharIds(excludeId = null) {
  const taken = new Set();
  for (const [id, p] of state.players.entries()) {
    if (id !== excludeId && p.charId !== 'custom') taken.add(p.charId);
  }
  return taken;
}

function firstAvailableChar(excludeId = null) {
  const taken = getTakenCharIds(excludeId);
  const free = CHARACTERS.find((c) => !taken.has(c.id));
  return free ? free.id : CHARACTERS[0].id;
}

function buildLobbySnapshot() {
  const list = [];
  for (const p of state.players.values()) {
    list.push({
      id: p.id,
      charId: p.charId,
      customName: p.customName || '',
      customColor: p.customColor || '#c85a32',
      role: p.role,
      alive: p.alive,
      score: p.score,
      x: Number(p.x.toFixed(2)),
      y: Number(p.y.toFixed(2)),
      z: Number(p.z.toFixed(2)),
      yaw: Number(p.yaw.toFixed(2)),
      propType: p.propType,
      propColor: p.propColor,
      locked: p.locked,
    });
  }
  return {
    phase: state.phase,
    round: state.round,
    phaseTimeLeft: Number(state.phaseTimeLeft.toFixed(1)),
    winner: state.winner,
    hpPenaltyEnabled: state.hpPenaltyEnabled,
    twoHuntersEnabled: state.twoHuntersEnabled,
    disableRudeTaunt: state.disableRudeTaunt,
    tauntParticles: state.tauntParticles,
    disablePropSprint: state.disablePropSprint,
    totalRounds: state.totalRounds,
    prepTime: state.prepTime,
    autoTauntInterval: state.autoTauntInterval,
    autoTauntRemaining: Number(Math.max(0, state.autoTauntInterval - state.autoTauntAccum).toFixed(1)),
    tauntCooldownTime: state.tauntCooldownTime,
    maxAmmo: state.maxAmmo,
    reloadTime: state.reloadTime,
    hunterHp: state.hunterHp,
    mapId: state.mapId,
    mapSeed: state.mapSeed,
    players: list,
  };
}

function broadcastState() {
  if (!state.isHost || state.mode !== 'online') return;
  net.broadcast({ type: 'state', snapshot: buildLobbySnapshot() });
}

function handleNetMessage(fromId, msg) {
  if (!msg || typeof msg !== 'object') return;

  hpPenaltyToggle.checked = state.hpPenaltyEnabled;
  hpPenaltyToggle.disabled = !state.isHost;
  hpPenaltyToggle.closest('.lobby-option')?.classList.toggle('disabled', !state.isHost);

  twoHuntersToggle.checked = state.twoHuntersEnabled;
  twoHuntersToggle.disabled = !state.isHost;
  twoHuntersToggle.closest('.lobby-option')?.classList.toggle('disabled', !state.isHost);

  disableRudeTauntToggle.checked = state.disableRudeTaunt;
  disableRudeTauntToggle.disabled = !state.isHost;
  disableRudeTauntToggle.closest('.lobby-option')?.classList.toggle('disabled', !state.isHost);

  tauntParticlesToggle.checked = state.tauntParticles;
  tauntParticlesToggle.disabled = !state.isHost;
  tauntParticlesToggle.closest('.lobby-option')?.classList.toggle('disabled', !state.isHost);

  disablePropSprintToggle.checked = state.disablePropSprint;
  disablePropSprintToggle.disabled = !state.isHost;
  disablePropSprintToggle.closest('.lobby-option')?.classList.toggle('disabled', !state.isHost);

  roundsPicker.querySelectorAll('.map-chip').forEach((btn) => {
    btn.classList.toggle('active', Number(btn.dataset.rounds) === state.totalRounds);
    btn.disabled = !state.isHost;
  });

  prepSlider.value = String(state.prepTime);
  prepSliderVal.textContent = `${state.prepTime}s`;
  prepSlider.disabled = !state.isHost;

  autoTauntSlider.value = String(state.autoTauntInterval);
  autoTauntSliderVal.textContent = state.autoTauntInterval <= 0 ? 'OFF' : `${state.autoTauntInterval}s`;
  autoTauntSlider.disabled = !state.isHost;

  tauntCooldownSlider.value = String(state.tauntCooldownTime);
  tauntCooldownSliderVal.textContent = `${state.tauntCooldownTime}s`;
  tauntCooldownSlider.disabled = !state.isHost;

  ammoSlider.value = String(state.maxAmmo);
  ammoSliderVal.textContent = String(state.maxAmmo);
  ammoSlider.disabled = !state.isHost;

  reloadSlider.value = String(state.reloadTime);
  reloadSliderVal.textContent = `${state.reloadTime.toFixed(1)}s`;
  reloadSlider.disabled = !state.isHost;

  lobbyMapPicker.querySelectorAll('.map-chip').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.map === state.mapId);
    btn.disabled = !state.isHost;
  });

  if (state.isHost) {
    if (msg.type === 'hello') {
      const taken = getTakenCharIds(fromId);
      const wantsCustom = msg.charId === 'custom';
      const chosen = wantsCustom ? 'custom' : taken.has(msg.charId) ? firstAvailableChar(fromId) : msg.charId;
      state.players.set(fromId, {
        id: fromId,
        charId: chosen,
        customName: (msg.customName || '').trim().slice(0, 16),
        customColor: msg.customColor || '#c85a32',
        role: 'prop',
        alive: true,
        score: 0,
        x: 0,
        y: 0,
        z: 10,
        yaw: 0,
        propType: null,
        propColor: null,
        locked: false,
      });
      broadcastState();
      renderLobby();
      renderCharacterGrid();
    } else if (msg.type === 'select_char') {
      const p = state.players.get(fromId);
      if (!p) return;
      const taken = getTakenCharIds(fromId);
      if (msg.charId === 'custom' || !taken.has(msg.charId)) {
        p.charId = msg.charId;
        p.customName = (msg.customName || '').trim().slice(0, 16);
        p.customColor = msg.customColor || '#c85a32';
        broadcastState();
        renderLobby();
        renderCharacterGrid();
      }
    } else if (msg.type === 'player_update') {
      const p = state.players.get(fromId);
      if (!p) return;
      p.x = msg.x;
      p.y = msg.y;
      p.z = msg.z;
      p.yaw = msg.yaw;
      p.propType = msg.propType;
      p.propColor = msg.propColor;
      p.locked = msg.locked;
    } else if (msg.type === 'shoot_request') {
      const shooter = state.players.get(fromId);
      if (!shooter || shooter.role !== 'hunter' || state.phase !== 'hunting') return;
      const muzzlePos = typeof msg.mx === 'number' ? new THREE.Vector3(msg.mx, msg.my, msg.mz) : null;
      processHunterShot(fromId, new THREE.Vector3(msg.ox, msg.oy, msg.oz), new THREE.Vector3(msg.dx, msg.dy, msg.dz), muzzlePos);
    } else if (msg.type === 'taunt_request') {
      const p = state.players.get(fromId);
      if (!p || p.role !== 'prop' || !p.alive) return;
      const reqIdx = typeof msg.tauntIdx === 'number' ? msg.tauntIdx : null;
      const allowedIdx = state.disableRudeTaunt && reqIdx === 0 ? null : reqIdx;
      triggerTauntEvent(fromId, allowedIdx);
    }
    return;
  }

  // Guest handling
  if (msg.type === 'welcome' || msg.type === 'state') {
    applySnapshot(msg.snapshot);
  } else if (msg.type === 'round_start') {
    applySnapshot(msg.snapshot);
    onEnterRoundPhase();
  } else if (msg.type === 'hunt_start') {
    state.phase = 'hunting';
    state.phaseTimeLeft = HUNT_DURATION;
    updatePhaseUI();
    sfx.huntStart();
  } else if (msg.type === 'taunt_event') {
    const tPos = new THREE.Vector3(msg.x, msg.y + 0.9, msg.z);
    if (state.tauntParticles) spawnBurst(tPos, 0xf2c94c, 16);
    showTauntToast(msg.charId, msg.customName, msg.customColor);
    sfx.whistle(tPos, msg.tauntIdx);
  } else if (msg.type === 'hunter_hurt') {
    state.hunterHp = msg.hp;
    const me = state.players.get(state.localId);
    if (me?.role === 'hunter') {
      triggerDamageFlash();
      if (state.hunterHp <= 0) {
        showDeathScene(me, null, 'Out of HP!', 'Too many wrong guesses…');
      }
    }
    updatePhaseUI();
  } else if (msg.type === 'tag_event') {
    const hitVec = new THREE.Vector3(msg.x, msg.y + 0.6, msg.z);
    spawnBurst(hitVec, 0xffcf5c, 22);
    spawnBurst(hitVec, 0xe04834, 14);
    spawnBeam(
      new THREE.Vector3(msg.ox, msg.oy, msg.oz),
      hitVec,
      0xffcf5c
    );
    showTagToast(msg.hunterCharId, msg.propCharId, msg.hunterName, msg.hunterColor, msg.propName, msg.propColor);
    const me = state.players.get(state.localId);
    if (me && msg.victimId === state.localId) {
      local.freeCam = false;
      const killer = getCharacter(msg.hunterCharId, msg.hunterName, msg.hunterColor);
      showDeathScene(me, killer, 'You Were Caught!', 'Entering Spectator Mode…');
    } else {
      sfx.death();
    }
  } else if (msg.type === 'shot_beam') {
    sfx.shoot();
    spawnBeam(
      new THREE.Vector3(msg.ox, msg.oy, msg.oz),
      new THREE.Vector3(msg.tx, msg.ty, msg.tz),
      0xffe099
    );
    if (msg.missed) {
      spawnBurst(new THREE.Vector3(msg.tx, msg.ty, msg.tz), 0xd8c3a5, 8);
    }
  } else if (msg.type === 'final_kill') {
    startFinalKillCam({
      hunterChar: getCharacter(msg.hunterCharId, msg.hunterName, msg.hunterColor),
      victimChar: getCharacter(msg.propCharId, msg.propName, msg.propColor),
      from: new THREE.Vector3(msg.ox, msg.oy, msg.oz),
      to: new THREE.Vector3(msg.x, msg.y + 0.65, msg.z),
      isHostTrigger: false,
    });
  } else if (msg.type === 'round_end') {
    endFinalKillCam();
    applySnapshot(msg.snapshot);
    showRoundEndOverlay();
  } else if (msg.type === 'show_podium') {
    applySnapshot(msg.snapshot);
    showPodiumOverlay();
  }
}

function applySnapshot(snapshot) {
  if (!snapshot) return;
  const prevPhase = state.phase;
  state.phase = snapshot.phase;
  state.round = snapshot.round;
  state.phaseTimeLeft = snapshot.phaseTimeLeft;
  state.winner = snapshot.winner;
  if (typeof snapshot.hpPenaltyEnabled === 'boolean') {
    state.hpPenaltyEnabled = snapshot.hpPenaltyEnabled;
  }
  if (typeof snapshot.twoHuntersEnabled === 'boolean') {
    state.twoHuntersEnabled = snapshot.twoHuntersEnabled;
  }
  if (typeof snapshot.disableRudeTaunt === 'boolean') {
    state.disableRudeTaunt = snapshot.disableRudeTaunt;
  }
  if (typeof snapshot.tauntParticles === 'boolean') {
    state.tauntParticles = snapshot.tauntParticles;
  }
  if (typeof snapshot.disablePropSprint === 'boolean') {
    state.disablePropSprint = snapshot.disablePropSprint;
  }
  if (typeof snapshot.totalRounds === 'number') {
    state.totalRounds = snapshot.totalRounds;
  }
  if (typeof snapshot.prepTime === 'number') {
    state.prepTime = snapshot.prepTime;
  }
  if (typeof snapshot.autoTauntInterval === 'number') {
    state.autoTauntInterval = snapshot.autoTauntInterval;
  }
  if (typeof snapshot.autoTauntRemaining === 'number' && !state.isHost) {
    state.autoTauntAccum = Math.max(0, state.autoTauntInterval - snapshot.autoTauntRemaining);
  }
  if (typeof snapshot.tauntCooldownTime === 'number') {
    state.tauntCooldownTime = snapshot.tauntCooldownTime;
  }
  if (typeof snapshot.maxAmmo === 'number') {
    state.maxAmmo = snapshot.maxAmmo;
  }
  if (typeof snapshot.reloadTime === 'number') {
    state.reloadTime = snapshot.reloadTime;
  }
  if (typeof snapshot.hunterHp === 'number') {
    state.hunterHp = snapshot.hunterHp;
  }
  if (snapshot.mapId && (snapshot.mapId !== state.mapId || (typeof snapshot.mapSeed === 'number' && snapshot.mapSeed !== state.mapSeed))) {
    switchMap(snapshot.mapId, snapshot.mapSeed);
  }

  const incomingIds = new Set();
  for (const data of snapshot.players) {
    incomingIds.add(data.id);
    const existing = state.players.get(data.id);
    if (existing) {
      existing.charId = data.charId;
      existing.customName = data.customName || '';
      existing.customColor = data.customColor || '#c85a32';
      existing.role = data.role;
      existing.alive = data.alive;
      existing.score = data.score;
      if (data.id !== state.localId) {
        existing.x = data.x;
        existing.y = data.y;
        existing.z = data.z;
        existing.yaw = data.yaw;
        existing.propType = data.propType;
        existing.propColor = data.propColor;
        existing.locked = data.locked;
      }
    } else {
      state.players.set(data.id, { ...data });
    }
  }

  for (const id of [...state.players.keys()]) {
    if (!incomingIds.has(id)) {
      state.players.delete(id);
      removeRemoteVisuals(id);
    }
  }

  const me = state.players.get(state.localId);
  if (me) state.selectedCharId = me.charId;

  if (prevPhase === 'lobby' && (state.phase === 'hiding' || state.phase === 'hunting')) {
    onEnterRoundPhase();
  }
  if (state.phase === 'lobby') {
    roundEndOverlay.classList.add('hidden');
    hud.classList.add('hidden');
    blindfoldOverlay.classList.add('hidden');
    menuOverlay.classList.remove('hidden');
    renderLobby();
    renderCharacterGrid();
  } else {
    renderHudRoster();
    updatePhaseUI();
  }
}

// ---------- UI Rendering ----------
function renderCharacterGrid() {
  const taken = getTakenCharIds(state.localId);
  charGrid.innerHTML = '';

  CHARACTERS.forEach((c) => {
    const isTaken = taken.has(c.id);
    const isSelected = state.selectedCharId === c.id;
    const card = document.createElement('button');
    card.type = 'button';
    card.className = `char-card${isSelected ? ' selected' : ''}${isTaken ? ' taken' : ''}`;
    card.style.setProperty('--char-accent', c.accent);
    card.disabled = isTaken;

    card.innerHTML = `
      ${isSelected ? '<span class="char-badge">YOU</span>' : isTaken ? '<span class="char-badge taken-badge">TAKEN</span>' : ''}
      <div class="char-avatar-wrap">
        <img src="${c.avatar}" alt="${c.name}" />
      </div>
      <div class="char-name">${c.name}</div>
      <div class="char-role">${c.roleHint}</div>
    `;

    card.addEventListener('click', () => {
      if (isTaken) return;
      sfx.click();
      state.selectedCharId = c.id;
      customCharBtn.classList.remove('active');
      customCharFields.classList.add('hidden');
      const me = state.players.get(state.localId);
      if (me) {
        me.charId = c.id;
        me.customName = '';
      }
      if (state.mode === 'online') {
        hpPenaltyToggle.checked = state.hpPenaltyEnabled;
  hpPenaltyToggle.disabled = !state.isHost;
  hpPenaltyToggle.closest('.lobby-option')?.classList.toggle('disabled', !state.isHost);

  twoHuntersToggle.checked = state.twoHuntersEnabled;
  twoHuntersToggle.disabled = !state.isHost;
  twoHuntersToggle.closest('.lobby-option')?.classList.toggle('disabled', !state.isHost);

  disableRudeTauntToggle.checked = state.disableRudeTaunt;
  disableRudeTauntToggle.disabled = !state.isHost;
  disableRudeTauntToggle.closest('.lobby-option')?.classList.toggle('disabled', !state.isHost);

  tauntParticlesToggle.checked = state.tauntParticles;
  tauntParticlesToggle.disabled = !state.isHost;
  tauntParticlesToggle.closest('.lobby-option')?.classList.toggle('disabled', !state.isHost);

  disablePropSprintToggle.checked = state.disablePropSprint;
  disablePropSprintToggle.disabled = !state.isHost;
  disablePropSprintToggle.closest('.lobby-option')?.classList.toggle('disabled', !state.isHost);

  roundsPicker.querySelectorAll('.map-chip').forEach((btn) => {
    btn.classList.toggle('active', Number(btn.dataset.rounds) === state.totalRounds);
    btn.disabled = !state.isHost;
  });

  prepSlider.value = String(state.prepTime);
  prepSliderVal.textContent = `${state.prepTime}s`;
  prepSlider.disabled = !state.isHost;

  autoTauntSlider.value = String(state.autoTauntInterval);
  autoTauntSliderVal.textContent = state.autoTauntInterval <= 0 ? 'OFF' : `${state.autoTauntInterval}s`;
  autoTauntSlider.disabled = !state.isHost;

  tauntCooldownSlider.value = String(state.tauntCooldownTime);
  tauntCooldownSliderVal.textContent = `${state.tauntCooldownTime}s`;
  tauntCooldownSlider.disabled = !state.isHost;

  ammoSlider.value = String(state.maxAmmo);
  ammoSliderVal.textContent = String(state.maxAmmo);
  ammoSlider.disabled = !state.isHost;

  reloadSlider.value = String(state.reloadTime);
  reloadSliderVal.textContent = `${state.reloadTime.toFixed(1)}s`;
  reloadSlider.disabled = !state.isHost;

  lobbyMapPicker.querySelectorAll('.map-chip').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.map === state.mapId);
    btn.disabled = !state.isHost;
  });

  if (state.isHost) {
          broadcastState();
          renderLobby();
        } else {
          net.sendToHost({ type: 'select_char', charId: c.id });
        }
      }
      renderCharacterGrid();
    });

    charGrid.appendChild(card);
  });
}

function openLobbyUI() {
  entryControls.classList.add('hidden');
  lobbyPanel.classList.remove('hidden');
  roomCodeValue.textContent = net.roomCode || '-----';
  renderCharacterGrid();
  renderLobby();
}

function renderLobby() {
  const list = [...state.players.values()];
  lobbyCount.textContent = `${list.length} / 8 Players`;
  lobbyPlayers.innerHTML = '';

  for (let i = 0; i < 8; i++) {
    const p = list[i];
    const row = document.createElement('div');
    if (p) {
      const c = charOf(p);
      const isMe = p.id === state.localId;
      row.className = 'lobby-player-row';
      row.style.setProperty('--char-accent', c.accent);
      row.innerHTML = `
        <img src="${c.avatar}" alt="${c.name}" />
        <div class="lobby-player-info">
          <div class="lobby-player-name">${c.name}${isMe ? ' (You)' : ''}</div>
          <div class="lobby-player-meta">${i === 0 ? 'HOST • ' : ''}${p.score} pts</div>
        </div>
      `;
    } else {
      row.className = 'lobby-player-row empty';
      row.innerHTML = `
        <div style="width:42px;height:42px;border-radius:50%;background:rgba(0,0,0,0.08);"></div>
        <div class="lobby-player-info">
          <div class="lobby-player-name">Waiting…</div>
          <div class="lobby-player-meta">Share the invite link</div>
        </div>
      `;
    }
    lobbyPlayers.appendChild(row);
  }

  hpPenaltyToggle.checked = state.hpPenaltyEnabled;
  hpPenaltyToggle.disabled = !state.isHost;
  hpPenaltyToggle.closest('.lobby-option')?.classList.toggle('disabled', !state.isHost);

  twoHuntersToggle.checked = state.twoHuntersEnabled;
  twoHuntersToggle.disabled = !state.isHost;
  twoHuntersToggle.closest('.lobby-option')?.classList.toggle('disabled', !state.isHost);

  disableRudeTauntToggle.checked = state.disableRudeTaunt;
  disableRudeTauntToggle.disabled = !state.isHost;
  disableRudeTauntToggle.closest('.lobby-option')?.classList.toggle('disabled', !state.isHost);

  tauntParticlesToggle.checked = state.tauntParticles;
  tauntParticlesToggle.disabled = !state.isHost;
  tauntParticlesToggle.closest('.lobby-option')?.classList.toggle('disabled', !state.isHost);

  disablePropSprintToggle.checked = state.disablePropSprint;
  disablePropSprintToggle.disabled = !state.isHost;
  disablePropSprintToggle.closest('.lobby-option')?.classList.toggle('disabled', !state.isHost);

  roundsPicker.querySelectorAll('.map-chip').forEach((btn) => {
    btn.classList.toggle('active', Number(btn.dataset.rounds) === state.totalRounds);
    btn.disabled = !state.isHost;
  });

  prepSlider.value = String(state.prepTime);
  prepSliderVal.textContent = `${state.prepTime}s`;
  prepSlider.disabled = !state.isHost;

  autoTauntSlider.value = String(state.autoTauntInterval);
  autoTauntSliderVal.textContent = state.autoTauntInterval <= 0 ? 'OFF' : `${state.autoTauntInterval}s`;
  autoTauntSlider.disabled = !state.isHost;

  tauntCooldownSlider.value = String(state.tauntCooldownTime);
  tauntCooldownSliderVal.textContent = `${state.tauntCooldownTime}s`;
  tauntCooldownSlider.disabled = !state.isHost;

  ammoSlider.value = String(state.maxAmmo);
  ammoSliderVal.textContent = String(state.maxAmmo);
  ammoSlider.disabled = !state.isHost;

  reloadSlider.value = String(state.reloadTime);
  reloadSliderVal.textContent = `${state.reloadTime.toFixed(1)}s`;
  reloadSlider.disabled = !state.isHost;

  lobbyMapPicker.querySelectorAll('.map-chip').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.map === state.mapId);
    btn.disabled = !state.isHost;
  });

  if (state.isHost) {
    startGameBtn.classList.remove('hidden');
    startGameBtn.textContent = `Start Round ${state.round}`;
    lobbyHint.textContent =
      list.length >= 2
        ? 'Ready! Click Start when everyone is in.'
        : 'Invite friends with the link, or start to test solo.';
  } else {
    startGameBtn.classList.add('hidden');
    lobbyHint.textContent = 'Waiting for host to start the round…';
  }
}

function renderHudRoster() {
  hudRoster.innerHTML = '';
  for (const p of state.players.values()) {
    const c = charOf(p);
    const pill = document.createElement('div');
    pill.className = `roster-pill${p.role === 'hunter' ? ' hunter' : ''}${!p.alive ? ' caught' : ''}`;
    pill.innerHTML = `
      <img src="${c.avatar}" alt="${c.name}" />
      <span class="r-name">${c.name}</span>
      <span class="r-tag">${p.role === 'hunter' ? 'HUNTER' : p.alive ? 'PROP' : 'OUT'}</span>
    `;
    hudRoster.appendChild(pill);
  }
}

function updatePhaseUI() {
  const me = state.players.get(state.localId);
  const isHunter = me?.role === 'hunter';

  roundChip.textContent = `Round ${state.round}`;
  const secs = Math.max(0, Math.ceil(state.phaseTimeLeft));
  const fever = isFeverActive();
  sfx.setFeverMode(fever);
  if (state.mode === 'solo') {
    timerDisplay.textContent = 'FREE';
    phasePill.textContent = 'PRACTICE';
    phasePill.classList.remove('hunt', 'fever');
  } else {
    const m = Math.floor(secs / 60);
    const s = String(secs % 60).padStart(2, '0');
    timerDisplay.textContent = `${m}:${s}`;
    phasePill.textContent = fever ? '🔥 FEVER' : state.phase === 'hiding' ? 'HIDING' : 'HUNTING';
    phasePill.classList.toggle('hunt', state.phase === 'hunting' && !fever);
    phasePill.classList.toggle('fever', fever);
  }

  const showAutoTaunt = state.mode !== 'solo' && state.phase === 'hunting' && state.autoTauntInterval > 0;
  autoTauntChip.classList.toggle('hidden', !showAutoTaunt);
  if (showAutoTaunt) {
    const rem = Math.max(0, Math.ceil(state.autoTauntInterval - state.autoTauntAccum));
    autoTauntChip.textContent = `♪ ${rem}s`;
  }

  roleBadge.textContent = isHunter ? 'HUNTER' : me?.alive ? 'PROP' : 'CAUGHT';
  roleBadge.classList.toggle('hunter', Boolean(isHunter));

  if (isHunter && state.phase === 'hiding') {
    blindfoldOverlay.classList.remove('hidden');
    blindfoldCountdown.textContent = String(secs);
  } else {
    blindfoldOverlay.classList.add('hidden');
  }

  controlsStrip.textContent = isHunter
    ? 'WASD Move • Shift Sprint • Space Jump • Left Click Fire Rifle'
    : 'WASD Move • E Disguise • Q Lock • LMB Rotate • V Freecam • F Taunt';

  const showHp = isHunter && state.hpPenaltyEnabled && state.mode !== 'solo';
  hunterHpPill.classList.toggle('hidden', !showHp);
  if (showHp) {
    const pct = Math.max(0, Math.min(100, state.hunterHp));
    hunterHpFill.style.width = `${pct}%`;
    hunterHpVal.textContent = String(Math.ceil(pct));
  }

  const showAmmo = isHunter && state.mode !== 'solo';
  hunterAmmoPill.classList.toggle('hidden', !showAmmo);
  if (showAmmo) {
    hunterAmmoVal.textContent = local.ammo <= 0 ? 'EMPTY' : `${local.ammo} / ${state.maxAmmo}`;
    hunterAmmoPill.classList.toggle('low-ammo', local.ammo <= 5);
  }

  const showTaunts = !isHunter && Boolean(me?.alive);
  tauntBtn.classList.toggle('hidden', !showTaunts);
  tauntSoundBar.classList.toggle('hidden', !showTaunts);
  const onCooldown = local.tauntCooldown > 0;
  tauntSoundBar.querySelectorAll('.emote-btn').forEach((btn) => {
    const idx = Number(btn.dataset.taunt);
    const isRudeBlocked = state.disableRudeTaunt && idx === 0;
    btn.classList.toggle('hidden', isRudeBlocked);
    btn.disabled = onCooldown;
  });
  const canHang = !isHunter && me?.alive && local.propType === 'wall_frame';
  hangBtn.classList.toggle('hidden', !canHang);
  if (canHang) {
    hangBtn.textContent = local.hanging ? '↓ Drop [H]' : '🖼 Hang [H]';
  }
  if (local.tauntCooldown > 0) {
    tauntBtn.disabled = true;
    tauntBtn.textContent = `♪ ${Math.ceil(local.tauntCooldown)}s`;
  } else {
    tauntBtn.disabled = false;
    tauntBtn.textContent = '♪ Taunt [F]';
  }

  const isSpectating = !isHunter && me && !me.alive && state.phase === 'hunting';
  controlsStrip.classList.toggle('hidden', Boolean(isSpectating));
  spectatorBar.classList.toggle('hidden', !isSpectating);
  if (isSpectating) {
    const target = getSpectateTarget();
    if (target) {
      const tc = charOf(target);
      specAvatar.src = tc.avatar;
      specName.textContent = `${tc.name} (${target.role === 'hunter' ? 'Hunter' : 'Prop'})`;
    } else {
      specName.textContent = 'No alive players';
    }
  }

  fpRifle.visible = Boolean(isHunter) && state.phase === 'hunting';
  lockChip.classList.toggle('hidden', isHunter || (!local.locked && !local.freeCam) || Boolean(isSpectating));
  if (local.freeCam && !isHunter && !isSpectating) {
    lockChip.textContent = 'FREECAM [V]';
  } else {
    lockChip.textContent = 'LOCKED';
  }
}

function tryToggleFreeCam() {
  const me = state.players.get(state.localId);
  if (!me || me.role !== 'prop' || !me.alive) return;
  if (state.phase === 'lobby' || state.phase === 'round_end') return;

  local.freeCam = !local.freeCam;
  if (local.freeCam) {
    local.freeCamPos.copy(camera.position);
    local.locked = true;
    sfx.lock(true);
  } else {
    sfx.lock(false);
  }
  updatePhaseUI();
}

function getAlivePlayers() {
  return [...state.players.values()].filter((p) => p.alive);
}

function getSpectateTarget() {
  const alive = getAlivePlayers();
  if (alive.length === 0) return null;
  let target = alive.find((p) => p.id === local.spectateId);
  if (!target) {
    target = alive[0];
    local.spectateId = target.id;
  }
  return target;
}

function cycleSpectate(dir = 1) {
  const alive = getAlivePlayers();
  if (alive.length === 0) return;
  const idx = alive.findIndex((p) => p.id === local.spectateId);
  const next = (idx + dir + alive.length) % alive.length;
  local.spectateId = alive[next].id;
  sfx.click();
  updatePhaseUI();
}

let killCam = null; // { active, elapsed, duration, from: Vector3, to: Vector3, timer: number|null }

function startFinalKillCam({ hunterChar, victimChar, from, to, isHostTrigger = false }) {
  document.exitPointerLock?.();
  deathOverlay.classList.add('hidden');
  blindfoldOverlay.classList.add('hidden');
  fpRifle.visible = false;

  fkHunterAvatar.src = hunterChar.avatar;
  fkHunterName.textContent = hunterChar.name;
  fkVictimAvatar.src = victimChar.avatar;
  fkVictimName.textContent = victimChar.name;
  finalKillOverlay.classList.remove('hidden');

  sfx.finalKill();
  spawnBeam(from, to, 0xffd566);
  spawnBurst(to, 0xffcf5c, 34);
  spawnBurst(to, 0xe04834, 20);

  if (killCam?.timer) clearTimeout(killCam.timer);
  killCam = {
    active: true,
    elapsed: 0,
    duration: 2.6,
    from: from.clone(),
    to: to.clone(),
    timer: setTimeout(() => {
      endFinalKillCam();
      if (isHostTrigger) {
        finishRound('hunter');
      }
    }, 2600),
  };
}

function endFinalKillCam() {
  if (killCam?.timer) clearTimeout(killCam.timer);
  killCam = null;
  finalKillOverlay.classList.add('hidden');
}

let deathTimer = null;

function showDeathScene(victimPlayer, killerChar, title = 'You Were Caught!', sub = 'Entering Spectator Mode…') {
  document.exitPointerLock?.();
  sfx.death();
  const vc = charOf(victimPlayer);
  deathEyebrow.textContent = killerChar ? 'CAUGHT!' : 'KNOCKED OUT!';
  deathVictimAvatar.src = vc.avatar;
  deathTitle.textContent = title;
  deathSub.textContent = sub;

  if (killerChar) {
    deathKillerRow.classList.remove('hidden');
    deathKillerAvatar.src = killerChar.avatar;
    deathKillerText.textContent = `Tagged by ${killerChar.name}`;
  } else {
    deathKillerRow.classList.add('hidden');
  }

  deathOverlay.classList.remove('hidden');
  if (deathTimer) clearTimeout(deathTimer);
  deathTimer = setTimeout(() => {
    deathOverlay.classList.add('hidden');
  }, 2400);
}

function triggerDamageFlash() {
  sfx.hurt();
  damageFlash.classList.add('active');
  setTimeout(() => damageFlash.classList.remove('active'), 260);
}

function showTauntToast(charId, customName = '', customColor = '#c85a32') {
  const c = getCharacter(charId, customName, customColor);
  const el = document.createElement('div');
  el.className = 'tag-toast';
  el.innerHTML = `
    <img src="${c.avatar}" alt="${c.name}" />
    <span>♪ ${c.name} taunted! (+25)</span>
  `;
  tagFeed.appendChild(el);
  setTimeout(() => el.remove(), 3000);
}

const TAUNT_KEYS = { Digit1: 0, Digit2: 1, Digit3: 2, Digit4: 3, Digit5: 4 };

function showEmoteToast(charId, emoji, customName = '', customColor = '#c85a32') {
  const c = getCharacter(charId, customName, customColor);
  const el = document.createElement('div');
  el.className = 'emote-toast';
  el.innerHTML = `
    <img src="${c.avatar}" alt="${c.name}" />
    <span>${c.name}</span>
    <span class="em-big">${emoji}</span>
  `;
  tagFeed.appendChild(el);
  setTimeout(() => el.remove(), 2600);
}

function tryEmote(emoji) {
  if (!['😂', '👀', '🔥', '💀'].includes(emoji)) return;
  if (local.emoteCooldown > 0) return;
  local.emoteCooldown = 1.2;
  if (state.isHost || state.mode === 'solo') {
    triggerEmoteEvent(state.localId, emoji);
  } else {
    net.sendToHost({ type: 'emote_request', emoji });
  }
}

function triggerEmoteEvent(playerId, emoji) {
  const p = state.players.get(playerId);
  if (!p) return;
  showEmoteToast(p.charId, emoji, p.customName, p.customColor);
  sfx.click();
  if (state.mode === 'online') {
    net.broadcast({
      type: 'emote_event',
      charId: p.charId,
      customName: p.customName || '',
      customColor: p.customColor || '#c85a32',
      emoji,
    });
  }
}

function tryTaunt(tauntIdx = null) {
  const me = state.players.get(state.localId);
  if (!me || me.role !== 'prop' || !me.alive) return;
  if (state.phase === 'lobby' || state.phase === 'round_end') return;
  if (local.tauntCooldown > 0) return;
  if (state.disableRudeTaunt && tauntIdx === 0) return;

  local.tauntCooldown = state.tauntCooldownTime;
  updatePhaseUI();

  if (state.isHost) {
    triggerTauntEvent(state.localId, tauntIdx);
  } else {
    net.sendToHost({ type: 'taunt_request', tauntIdx });
  }
}

function triggerTauntEvent(playerId, forcedIdx = null) {
  const p = state.players.get(playerId);
  if (!p) return;
  p.score += 25;
  const tauntIdx =
    typeof forcedIdx === 'number'
      ? forcedIdx
      : sfx.pickRandomTauntIndex(state.disableRudeTaunt);
  const tPos = new THREE.Vector3(p.x, p.y + 0.9, p.z);
  if (state.tauntParticles) spawnBurst(tPos, 0xf2c94c, 16);
  showTauntToast(p.charId, p.customName, p.customColor);
  sfx.whistle(tPos, tauntIdx);
  if (state.mode === 'online') {
    net.broadcast({
      type: 'taunt_event',
      charId: p.charId,
      customName: p.customName || '',
      customColor: p.customColor || '#c85a32',
      tauntIdx,
      x: p.x,
      y: p.y,
      z: p.z,
    });
    broadcastState();
  }
}

function showTagToast(hunterCharId, propCharId, hunterName = '', hunterColor = '#c85a32', propName = '', propColor = '#c85a32') {
  const h = getCharacter(hunterCharId, hunterName, hunterColor);
  const p = getCharacter(propCharId, propName, propColor);
  const el = document.createElement('div');
  el.className = 'tag-toast';
  el.innerHTML = `
    <img src="${h.avatar}" alt="${h.name}" />
    <span>${h.name} tagged ${p.name}!</span>
    <img src="${p.avatar}" alt="${p.name}" />
  `;
  tagFeed.appendChild(el);
  setTimeout(() => el.remove(), 3800);
}

// ---------- Round Lifecycle (Host / Solo) ----------
function startRound() {
  const list = [...state.players.values()];
  if (list.length === 0) return;

  if (state.mode === 'solo') {
    const newSeed = Math.floor(Math.random() * 1000000);
    switchMap(state.mapId, newSeed);
    const me = list[0];
    me.role = 'prop';
    me.alive = true;
    me.propType = null;
    me.propColor = null;
    state.phase = 'hiding';
    state.phaseTimeLeft = 999;
    onEnterRoundPhase();
    return;
  }

  // Fresh random prop layout every single round!
  const newSeed = Math.floor(Math.random() * 1000000);
  switchMap(state.mapId, newSeed);

  // Rotate Hunter role each round (1 Hunter, or 2 Hunters when enabled & 3+ players!)
  const hunterCount = state.twoHuntersEnabled && list.length >= 3 ? 2 : 1;
  const hunterIndices = new Set();
  for (let i = 0; i < hunterCount; i++) {
    hunterIndices.add((state.hunterIndex + i) % list.length);
  }
  state.hunterIndex = (state.hunterIndex + hunterCount) % list.length;

  list.forEach((p, idx) => {
    p.role = hunterIndices.has(idx) ? 'hunter' : 'prop';
    p.alive = true;
    p.propType = null;
    p.propColor = null;
    p.locked = false;
    const spawn = p.role === 'hunter'
      ? map.hunterSpawn.clone().add(new THREE.Vector3((idx % 2 === 0 ? -1 : 1) * (hunterCount > 1 ? 0.9 : 0), 0, 0))
      : map.propSpawns[idx % map.propSpawns.length];
    p.x = spawn.x;
    p.y = 0;
    p.z = spawn.z;
    p.yaw = 0;
  });

  state.phase = 'hiding';
  state.phaseTimeLeft = state.prepTime;
  state.winner = null;
  state.lastTickSec = -1;
  state.lastFeverTauntSec = -1;
  state.autoTauntAccum = 0;
  state.hunterHp = 100;
  sfx.setFeverMode(false);

  onEnterRoundPhase();
  net.broadcast({ type: 'round_start', snapshot: buildLobbySnapshot() });
}

function onEnterRoundPhase() {
  menuOverlay.classList.add('hidden');
  roundEndOverlay.classList.add('hidden');
  hud.classList.remove('hidden');

  const me = state.players.get(state.localId);
  const spawn = me?.role === 'hunter'
    ? map.hunterSpawn
    : map.propSpawns[Math.floor(Math.random() * map.propSpawns.length)];

  local.pos.copy(spawn);
  local.velY = 0;
  local.grounded = true;
  // Face toward the central zellige fountain plaza (0, 0, 0)
  local.yaw = Math.atan2(local.pos.x, local.pos.z);
  local.pitch = 0.14;
  local.propYaw = local.yaw + Math.PI;
  local.propType = null;
  local.propColor = null;
  local.locked = false;
  local.hanging = false;
  local.freeCam = false;
  local.ammo = state.maxAmmo;

  rebuildLocalAvatar();
  renderHudRoster();
  updatePhaseUI();
  pointerHint.classList.toggle('hidden', isPointerLocked);
}

function checkRoundWinCondition() {
  if (!state.isHost || state.mode !== 'online') return false;
  const props = [...state.players.values()].filter((p) => p.role === 'prop');
  const aliveProps = props.filter((p) => p.alive);
  if (props.length > 0 && aliveProps.length === 0) {
    finishRound('hunter');
    return true;
  }
  return false;
}

function finishRound(winner) {
  state.phase = 'round_end';
  state.winner = winner;
  sfx.setFeverMode(false);
  for (const p of state.players.values()) {
    if (winner === 'props' && p.role === 'prop' && p.alive) {
      p.score += 100;
    } else if (winner === 'hunter' && p.role === 'hunter') {
      p.score += 100;
    }
  }
  showRoundEndOverlay();
  if (state.mode === 'online') {
    net.broadcast({ type: 'round_end', snapshot: buildLobbySnapshot() });
  }
}

function showRoundEndOverlay() {
  document.exitPointerLock?.();
  blindfoldOverlay.classList.add('hidden');
  deathOverlay.classList.add('hidden');
  roundEndOverlay.classList.remove('hidden');

  const hunterWins = state.winner === 'hunter';
  roundEndEyebrow.textContent = `ROUND ${state.round} COMPLETE`;
  roundEndTitle.textContent = hunterWins ? 'Hunter Caught Everyone!' : 'Props Survived!';
  roundEndSub.textContent = 'The Hunter role rotates to the next player.';

  const me = state.players.get(state.localId);
  const iWon = (hunterWins && me?.role === 'hunter') || (!hunterWins && me?.role === 'prop');
  if (hunterWins && me?.role === 'hunter') {
    sfx.hunterWin();
  } else if (!hunterWins && me?.role === 'hunter') {
    sfx.hunterLose();
  } else if (iWon) {
    sfx.roundWin();
  } else {
    sfx.roundLose();
  }

  scoreboardEl.innerHTML = '';
  const sorted = [...state.players.values()].sort((a, b) => b.score - a.score);
  sorted.forEach((p) => {
    const c = charOf(p);
    const row = document.createElement('div');
    row.className = 'score-row';
    row.style.setProperty('--char-accent', c.accent);
    row.innerHTML = `
      <img src="${c.avatar}" alt="${c.name}" />
      <div class="s-name">${c.name}</div>
      <div class="s-role">${p.role === 'hunter' ? 'Hunter' : p.alive ? 'Survived' : 'Caught'}</div>
      <div class="s-pts">${p.score}</div>
    `;
    scoreboardEl.appendChild(row);
  });

  const isFinalRound = state.totalRounds > 0 && state.round >= state.totalRounds;
  nextRoundBtn.classList.toggle('hidden', (!state.isHost && state.mode === 'online') || isFinalRound);
  viewPodiumBtn.classList.toggle('hidden', !state.isHost && state.mode === 'online');
  backLobbyBtn.classList.toggle('hidden', !state.isHost && state.mode === 'online');
}

function showPodiumOverlay() {
  document.exitPointerLock?.();
  blindfoldOverlay.classList.add('hidden');
  roundEndOverlay.classList.add('hidden');
  podiumOverlay.classList.remove('hidden');
  sfx.roundWin();

  const sorted = [...state.players.values()].sort((a, b) => b.score - a.score);
  const top = [sorted[1], sorted[0], sorted[2]]; // 2nd | 1st | 3rd visual layout
  const classes = ['second', 'first', 'third'];
  const medals = ['🥈 2nd', '🥇 1st', '🥉 3rd'];

  podiumStage.innerHTML = '';
  top.forEach((p, idx) => {
    if (!p) return;
    const c = charOf(p);
    const slot = document.createElement('div');
    slot.className = `podium-slot ${classes[idx]}`;
    slot.style.setProperty('--char-accent', c.accent);
    slot.innerHTML = `
      <img class="podium-avatar" src="${c.avatar}" alt="${c.name}" />
      <div class="podium-name">${c.name}</div>
      <div class="podium-score">${p.score} pts</div>
      <div class="podium-pillar">${medals[idx].split(' ')[0]}</div>
    `;
    podiumStage.appendChild(slot);
  });

  podiumRest.innerHTML = '';
  sorted.slice(3).forEach((p, i) => {
    const c = charOf(p);
    const row = document.createElement('div');
    row.className = 'score-row';
    row.style.setProperty('--char-accent', c.accent);
    row.innerHTML = `
      <img src="${c.avatar}" alt="${c.name}" />
      <div class="s-name">#${i + 4} ${c.name}</div>
      <div class="s-pts">${p.score}</div>
    `;
    podiumRest.appendChild(row);
  });

  newMatchBtn.classList.toggle('hidden', !state.isHost && state.mode === 'online');
  podiumLobbyBtn.classList.toggle('hidden', !state.isHost && state.mode === 'online');
}

// ---------- Local & Remote 3D Avatars ----------
function rebuildLocalAvatar() {
  const me = state.players.get(state.localId);
  if (!me) return;
  const key = `${me.charId}_${me.customName || ''}_${me.customColor || ''}_${me.role}_${local.propType || 'human'}_${local.propColor ?? ''}`;
  if (local.localAvatar && local.localAvatarKey === key) return;

  if (local.localAvatar) {
    scene.remove(local.localAvatar);
    local.localAvatar = null;
  }

  let mesh;
  if (me.role === 'prop' && local.propType) {
    mesh = createPropMesh(local.propType, local.propColor);
  } else {
    mesh = createCharacterMesh(charOf(me), me.role === 'hunter');
  }
  local.localAvatar = mesh;
  local.localAvatarKey = key;
  scene.add(mesh);
}

const remoteVisuals = new Map(); // id -> { group, nameplate, key }

function removeRemoteVisuals(id) {
  const v = remoteVisuals.get(id);
  if (v) {
    scene.remove(v.group);
    disposeObject(v.group);
    remoteVisuals.delete(id);
  }
}

function lerpAngle(current, target, alpha) {
  let diff = ((target - current + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return current + diff * alpha;
}

function syncRemoteVisuals(dt = 0.016) {
  const me = state.players.get(state.localId);
  const amHunter = me?.role === 'hunter';
  const posAlpha = 1 - Math.exp(-15 * dt);
  const rotAlpha = 1 - Math.exp(-18 * dt);

  for (const [id, p] of state.players.entries()) {
    if (id === state.localId) continue;

    let v = remoteVisuals.get(id);
    const key = `${p.charId}_${p.customName || ''}_${p.customColor || ''}_${p.role}_${p.propType || 'human'}_${p.propColor ?? ''}_${p.alive}`;

    if (!v || v.key !== key) {
      removeRemoteVisuals(id);
      const group = new THREE.Group();
      const body =
        p.role === 'prop' && p.propType
          ? createPropMesh(p.propType, p.propColor)
          : createCharacterMesh(charOf(p), p.role === 'hunter');
      group.add(body);

      const nameplate = createNameplateSprite(
        charOf(p),
        p.role === 'hunter' ? 'HUNTER' : ''
      );
      nameplate.position.y = p.propType ? 1.55 : 2.15;
      group.add(nameplate);

      group.userData.playerId = id;
      scene.add(group);
      v = { group, nameplate, key };
      remoteVisuals.set(id, v);
    }

    // Frame-rate-independent smooth interpolation (fixes remote Hunter lag/jitter!)
    v.group.position.x += (p.x - v.group.position.x) * posAlpha;
    v.group.position.y += (p.y - v.group.position.y) * posAlpha;
    v.group.position.z += (p.z - v.group.position.z) * posAlpha;
    v.group.rotation.y = lerpAngle(v.group.rotation.y, p.yaw, rotAlpha);

    // Smart visibility: hide caught props, and hide floating nameplate from the Hunter while a Prop is disguised!
    // Caught spectators see everyone's nameplates.
    const isHidden = !p.alive;
    v.group.visible = !isHidden;
    const isDisguisedProp = p.role === 'prop' && Boolean(p.propType);
    const amSpectating = me && me.role === 'prop' && !me.alive;
    v.nameplate.visible = amSpectating ? true : !(amHunter && isDisguisedProp);
  }
}

// ---------- Shooting / Tagging ----------
const raycaster = new THREE.Raycaster();

function triggerShoot() {
  const me = state.players.get(state.localId);
  if (!me || me.role !== 'hunter' || state.phase !== 'hunting') return;
  if (local.shootCooldown > 0) return;
  if (local.ammo <= 0) {
    local.shootCooldown = 0.25;
    sfx.click();
    return;
  }
  local.ammo -= 1;
  local.shootCooldown = state.reloadTime;
  local.rifleRecoil = 1.0;
  muzzleFlashTimer = 0.08;
  fpMuzzleFlash.visible = true;
  sfx.shoot();
  updatePhaseUI();

  // Raycast accurately from camera crosshair, but spawn bullet visually from the rifle muzzle!
  const origin = camera.position.clone();
  const dir = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion).normalize();
  const muzzle = fpRifle.visible ? getLocalRifleMuzzleWorld() : origin.clone();

  if (state.isHost) {
    processHunterShot(state.localId, origin, dir, muzzle);
  } else {
    net.sendToHost({
      type: 'shoot_request',
      ox: origin.x,
      oy: origin.y,
      oz: origin.z,
      mx: muzzle.x,
      my: muzzle.y,
      mz: muzzle.z,
      dx: dir.x,
      dy: dir.y,
      dz: dir.z,
    });
  }
}

function processHunterShot(hunterId, origin, dir, muzzleOrigin = null) {
  const hunter = state.players.get(hunterId);
  if (!hunter) return;

  const visualStart = muzzleOrigin || new THREE.Vector3(
    hunter.x + Math.sin(hunter.yaw) * 0.85,
    hunter.y + 1.04,
    hunter.z + Math.cos(hunter.yaw) * 0.85
  );

  let closestTarget = null;
  let closestDist = 30;

  // Check distance to each alive Prop using a generous capsule sphere check
  for (const p of state.players.values()) {
    if (p.role !== 'prop' || !p.alive) continue;
    const targetCenter = new THREE.Vector3(p.x, p.y + 0.65, p.z);
    const toTarget = targetCenter.clone().sub(origin);
    const proj = toTarget.dot(dir);
    if (proj < 0 || proj > closestDist) continue;
    const perpSq = toTarget.lengthSq() - proj * proj;
    const hitRadius = p.propType ? (PROP_DEFS[p.propType]?.radius ?? 0.55) + 0.35 : 0.62;
    if (perpSq <= hitRadius * hitRadius) {
      closestDist = proj;
      closestTarget = p;
    }
  }

  if (closestTarget) {
    closestTarget.alive = false;
    hunter.score += 150;
    const hitPos = new THREE.Vector3(closestTarget.x, closestTarget.y, closestTarget.z);
    const burstPos = hitPos.clone().add(new THREE.Vector3(0, 0.6, 0));
    spawnBurst(burstPos, 0xffcf5c, 22);
    spawnBurst(burstPos, 0xe04834, 14);
    spawnBeam(visualStart, burstPos, 0xffcf5c);
    showTagToast(hunter.charId, closestTarget.charId, hunter.customName, hunter.customColor, closestTarget.customName, closestTarget.customColor);

    // Check if that was the LAST surviving Prop -> trigger cinematic Slow-Mo Final Shot!
    const remainingProps = [...state.players.values()].filter((p) => p.role === 'prop' && p.alive);
    const isFinalKill = state.mode === 'online' && remainingProps.length === 0;

    if (isFinalKill) {
      net.broadcast({
        type: 'final_kill',
        hunterCharId: hunter.charId,
        hunterName: hunter.customName || '',
        hunterColor: hunter.customColor || '#c85a32',
        propCharId: closestTarget.charId,
        propName: closestTarget.customName || '',
        propColor: closestTarget.customColor || '#c85a32',
        ox: visualStart.x,
        oy: visualStart.y,
        oz: visualStart.z,
        x: hitPos.x,
        y: hitPos.y,
        z: hitPos.z,
      });
      renderHudRoster();
      broadcastState();
      startFinalKillCam({
        hunterChar: charOf(hunter),
        victimChar: charOf(closestTarget),
        from: visualStart,
        to: burstPos,
        isHostTrigger: true,
      });
      return;
    }

    if (closestTarget.id === state.localId) {
      local.freeCam = false;
      showDeathScene(closestTarget, charOf(hunter), 'You Were Caught!', 'Entering Spectator Mode…');
    } else {
      sfx.death();
    }

    net.broadcast({
      type: 'tag_event',
      victimId: closestTarget.id,
      hunterCharId: hunter.charId,
      hunterName: hunter.customName || '',
      hunterColor: hunter.customColor || '#c85a32',
      propCharId: closestTarget.charId,
      propName: closestTarget.customName || '',
      propColor: closestTarget.customColor || '#c85a32',
      ox: visualStart.x,
      oy: visualStart.y,
      oz: visualStart.z,
      x: hitPos.x,
      y: hitPos.y,
      z: hitPos.z,
    });
    renderHudRoster();
    broadcastState();
  } else {
    const endPoint = origin.clone().add(dir.multiplyScalar(18));
    spawnBeam(visualStart, endPoint, 0xffe099);
    spawnBurst(endPoint, 0xd8c3a5, 7);
    sfx.miss();
    net.broadcast({
      type: 'shot_beam',
      ox: visualStart.x,
      oy: visualStart.y,
      oz: visualStart.z,
      tx: endPoint.x,
      ty: endPoint.y,
      tz: endPoint.z,
      missed: true,
    });

    if (state.hpPenaltyEnabled && state.mode === 'online') {
      state.hunterHp = Math.max(0, state.hunterHp - 20);
      if (hunterId === state.localId) {
        triggerDamageFlash();
        if (state.hunterHp <= 0) {
          showDeathScene(hunter, null, 'Out of HP!', 'Too many wrong guesses…');
        }
      }
      net.broadcast({ type: 'hunter_hurt', hp: state.hunterHp });
      updatePhaseUI();
      if (state.hunterHp <= 0) {
        finishRound('props');
      } else {
        broadcastState();
      }
    }
  }
}

// ---------- Disguise Mechanic ----------
function updateAimedProp() {
  const me = state.players.get(state.localId);
  if (!me || me.role !== 'prop' || !me.alive || state.phase === 'lobby' || state.phase === 'round_end') {
    local.aimedWorldProp = null;
    promptPill.classList.add('hidden');
    crosshair.classList.remove('active');
    return;
  }

  raycaster.setFromCamera(new THREE.Vector2(0, 0), camera);
  const hits = raycaster.intersectObjects(map.worldProps, true);
  let found = null;
  for (const hit of hits) {
    if (hit.distance > 11.5) break;
    const ref = hit.object.userData.worldPropRef;
    if (ref) {
      found = ref;
      break;
    }
  }

  local.aimedWorldProp = found;
  if (found) {
    promptPill.textContent = `[E] Disguise as ${found.userData.propLabel}`;
    promptPill.classList.remove('hidden');
    crosshair.classList.add('active');
  } else {
    promptPill.classList.add('hidden');
    crosshair.classList.remove('active');
  }
}

function tryDisguise() {
  const me = state.players.get(state.localId);
  if (!me || me.role !== 'prop' || !me.alive) return;
  if (!local.aimedWorldProp) return;

  local.propType = local.aimedWorldProp.userData.propType;
  local.propColor = local.aimedWorldProp.userData.variantColor;
  if (local.propType !== 'wall_frame') local.hanging = false;
  me.propType = local.propType;
  me.propColor = local.propColor;

  rebuildLocalAvatar();
  updatePhaseUI();
  spawnBurst(local.pos.clone().add(new THREE.Vector3(0, 0.5, 0)), 0x62e0b4, 14);
  sfx.disguise();
}

function tryToggleHang() {
  const me = state.players.get(state.localId);
  if (!me || me.role !== 'prop' || !me.alive || local.propType !== 'wall_frame') return;

  if (local.hanging) {
    local.hanging = false;
    local.locked = false;
    local.velY = 0;
    sfx.lock(false);
    updatePhaseUI();
    return;
  }

  // Find the nearest wall (perimeter bound OR tall collider face) to snap flush onto!
  const px = local.pos.x;
  const pz = local.pos.z;
  let bestDist = 2.6;
  let snapX = px;
  let snapZ = pz;
  let snapYaw = local.propYaw;
  let foundWall = false;

  const checkWall = (dist, sx, sz, yaw) => {
    if (dist < bestDist) {
      bestDist = dist;
      snapX = sx;
      snapZ = sz;
      snapYaw = yaw;
      foundWall = true;
    }
  };

  // Perimeter walls (flush inside bounds)
  const b = map.bounds + 0.16;
  checkWall(Math.abs(-b - pz), px, -b, 0);              // North wall facing +Z
  checkWall(Math.abs(b - pz), px, b, Math.PI);           // South wall facing -Z
  checkWall(Math.abs(-b - px), -b, pz, Math.PI / 2);     // West wall facing +X
  checkWall(Math.abs(b - px), b, pz, -Math.PI / 2);      // East wall facing -X

  // Tall interior building / partition wall colliders
  for (const c of map.colliders) {
    if (c.maxY < 2.2) continue;
    const withinX = px >= c.minX - 0.5 && px <= c.maxX + 0.5;
    const withinZ = pz >= c.minZ - 0.5 && pz <= c.maxZ + 0.5;
    if (withinX) {
      checkWall(Math.abs(pz - c.maxZ), THREE.MathUtils.clamp(px, c.minX + 0.45, c.maxX - 0.45), c.maxZ + 0.08, 0);
      checkWall(Math.abs(pz - c.minZ), THREE.MathUtils.clamp(px, c.minX + 0.45, c.maxX - 0.45), c.minZ - 0.08, Math.PI);
    }
    if (withinZ) {
      checkWall(Math.abs(px - c.maxX), c.maxX + 0.08, THREE.MathUtils.clamp(pz, c.minZ + 0.45, c.maxZ - 0.45), Math.PI / 2);
      checkWall(Math.abs(px - c.minX), c.minX - 0.08, THREE.MathUtils.clamp(pz, c.minZ + 0.45, c.maxZ - 0.45), -Math.PI / 2);
    }
  }

  if (foundWall) {
    local.pos.x = snapX;
    local.pos.z = snapZ;
    local.propYaw = snapYaw;
  }
  local.pos.y = 1.85;
  local.velY = 0;
  local.hanging = true;
  local.locked = true;
  sfx.lock(true);
  spawnBurst(local.pos.clone().add(new THREE.Vector3(0, 0.5, 0)), 0xf2c94c, 10);
  updatePhaseUI();
}

// ---------- Collision, Climbing & Movement ----------
function getGroundHeightAt(x, z, currentY) {
  let highest = 0;
  const footMargin = PLAYER_RADIUS * 0.55;
  const stepTolerance = 0.42; // lets you land cleanly onto ledges you jump close to

  // Map surfaces: market stalls, Karantika counter, dining tables, fountain rim, low walls
  for (const c of map.colliders) {
    if (c.maxY <= 0.05) continue;
    // Ignore tall building walls/roofs unless player is actually already above them
    if (currentY + stepTolerance < c.maxY) continue;
    if (
      x + footMargin >= c.minX &&
      x - footMargin <= c.maxX &&
      z + footMargin >= c.minZ &&
      z - footMargin <= c.maxZ
    ) {
      if (c.maxY > highest) highest = c.maxY;
    }
  }

  // Climbable world props: tables, crates, barrels, stools, chairs, cushions, soda crates
  for (const wp of map.worldProps) {
    const type = wp.userData?.propType;
    const def = PROP_DEFS[type];
    if (!def || def.height > 1.25 || def.height < 0.2) continue;
    const topY = wp.position.y + def.height * 0.85;
    if (currentY + stepTolerance < topY) continue;
    const dx = x - wp.position.x;
    const dz = z - wp.position.z;
    const r = def.radius + footMargin * 0.6;
    if (dx * dx + dz * dz <= r * r) {
      if (topY > highest) highest = topY;
    }
  }

  // Climbable other alive players (stand on top of friends or disguised props!)
  for (const [id, p] of state.players.entries()) {
    if (id === state.localId || !p.alive) continue;
    const otherH = p.role === 'prop' && p.propType ? (PROP_DEFS[p.propType]?.height ?? 0.9) : 1.72;
    const topY = p.y + otherH;
    if (currentY + stepTolerance < topY) continue;
    const dx = x - p.x;
    const dz = z - p.z;
    const r = getEffectiveRadius(p.role === 'prop' ? p.propType : null) + footMargin * 0.7;
    if (dx * dx + dz * dz <= r * r) {
      if (topY > highest) highest = topY;
    }
  }

  return highest;
}

function getEffectiveRadius(propType) {
  if (!propType) return PLAYER_RADIUS;
  return PROP_DEFS[propType]?.radius ?? PLAYER_RADIUS;
}

function resolveCollisions(pos) {
  pos.x = THREE.MathUtils.clamp(pos.x, -map.bounds, map.bounds);
  pos.z = THREE.MathUtils.clamp(pos.z, -map.bounds, map.bounds);

  const me = state.players.get(state.localId);
  const myRadius = me?.role === 'prop' ? getEffectiveRadius(local.propType) : PLAYER_RADIUS;

  // 1. Static map AABB colliders (walls, counters, stalls, tables, fountain, trees)
  for (const c of map.colliders) {
    if (pos.y >= c.maxY - 0.35) continue;
    const nearX = THREE.MathUtils.clamp(pos.x, c.minX, c.maxX);
    const nearZ = THREE.MathUtils.clamp(pos.z, c.minZ, c.maxZ);
    const dx = pos.x - nearX;
    const dz = pos.z - nearZ;
    const distSq = dx * dx + dz * dz;
    if (distSq < myRadius * myRadius) {
      const dist = Math.sqrt(distSq);
      if (dist > 0.0001) {
        const push = myRadius - dist;
        pos.x += (dx / dist) * push;
        pos.z += (dz / dist) * push;
      } else {
        pos.x += myRadius;
      }
    }
  }

  // 2. Solid collision against world props (prevents merging inside items!)
  for (const wp of map.worldProps) {
    const type = wp.userData?.propType;
    const def = PROP_DEFS[type];
    if (!def) continue;
    const propTopY = wp.position.y + def.height * 0.85;
    // If standing/jumping on top of the prop, allow walking across its surface
    if (pos.y >= propTopY - 0.35) continue;
    // If prop sits elevated on a counter/table above our head, ignore
    if (wp.position.y > pos.y + 1.4) continue;

    const minDist = myRadius + def.radius * 0.86;
    const dx = pos.x - wp.position.x;
    const dz = pos.z - wp.position.z;
    const distSq = dx * dx + dz * dz;
    if (distSq < minDist * minDist) {
      const dist = Math.sqrt(distSq);
      if (dist > 0.0001) {
        const push = minDist - dist;
        pos.x += (dx / dist) * push;
        pos.z += (dz / dist) * push;
      } else {
        pos.x += minDist;
      }
    }
  }

  // 3. Solid collision between Props (prevents merging, allows climbing on top!)
  // Hunters cannot physically push or bump-check disguised survivors.
  for (const [id, p] of state.players.entries()) {
    if (id === state.localId || !p.alive) continue;
    if (me?.role === 'hunter' || p.role === 'hunter') continue;
    const otherH = p.role === 'prop' && p.propType ? (PROP_DEFS[p.propType]?.height ?? 0.9) : 1.72;
    const otherTopY = p.y + otherH;
    // If standing/jumping on top of another player, don't push off horizontally
    if (pos.y >= otherTopY - 0.35) continue;
    if (Math.abs(pos.y - p.y) > 1.2) continue;
    const otherRadius = p.role === 'prop' ? getEffectiveRadius(p.propType) : PLAYER_RADIUS;
    const minDist = myRadius + otherRadius * 0.9;
    const dx = pos.x - p.x;
    const dz = pos.z - p.z;
    const distSq = dx * dx + dz * dz;
    if (distSq < minDist * minDist) {
      const dist = Math.sqrt(distSq);
      if (dist > 0.0001) {
        const push = minDist - dist;
        pos.x += (dx / dist) * push;
        pos.z += (dz / dist) * push;
      } else {
        pos.x += minDist;
      }
    }
  }
}

// ---------- Input Listeners ----------
window.addEventListener('keydown', (e) => {
  keys[e.code] = true;
  if (state.phase === 'lobby' || state.phase === 'round_end') return;
  if (e.code in TAUNT_KEYS) {
    tryTaunt(TAUNT_KEYS[e.code]);
    return;
  }
  const me = state.players.get(state.localId);
  if (me && me.role === 'prop' && !me.alive) {
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') cycleSpectate(-1);
    if (e.code === 'ArrowRight' || e.code === 'KeyD') cycleSpectate(1);
    return;
  }
  if (e.code === 'KeyE') tryDisguise();
  if (e.code === 'KeyF') tryTaunt();
  if (e.code === 'KeyH') tryToggleHang();
  if (e.code === 'KeyV') tryToggleFreeCam();
  if (e.code === 'KeyQ') {
    const me = state.players.get(state.localId);
    if (me?.role === 'prop') {
      local.locked = !local.locked;
      sfx.lock(local.locked);
      updatePhaseUI();
    }
  }
});

window.addEventListener('keyup', (e) => {
  keys[e.code] = false;
});

canvas.addEventListener('mousedown', (e) => {
  sfx.unlock();
  if (state.phase === 'lobby' || state.phase === 'round_end') return;
  if (e.button === 2) {
    const me = state.players.get(state.localId);
    if (me?.role === 'prop') {
      local.locked = !local.locked;
      sfx.lock(local.locked);
      updatePhaseUI();
    }
    return;
  }
  if (!isPointerLocked) {
    canvas.requestPointerLock?.();
    isDragging = true;
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
    return;
  }
  if (e.button === 0) {
    isLeftMouseHeld = true;
    const me = state.players.get(state.localId);
    if (me?.role === 'prop' && me?.alive && !local.hanging) {
      local.locked = true;
      updatePhaseUI();
    }
    triggerShoot();
  }
});

canvas.addEventListener('contextmenu', (e) => e.preventDefault());

window.addEventListener('mouseup', (e) => {
  isDragging = false;
  if (e.button === 0) isLeftMouseHeld = false;
});

window.addEventListener('mousemove', (e) => {
  if (state.phase === 'lobby' || state.phase === 'round_end') return;
  if (isPointerLocked) {
    local.yaw -= e.movementX * 0.0024;
    local.pitch = THREE.MathUtils.clamp(local.pitch + e.movementY * 0.0022, -0.85, 0.95);
  } else if (isDragging) {
    const dx = e.clientX - lastMouseX;
    const dy = e.clientY - lastMouseY;
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
    local.yaw -= dx * 0.004;
    local.pitch = THREE.MathUtils.clamp(local.pitch + dy * 0.0035, -0.85, 0.95);
  }
});

document.addEventListener('pointerlockchange', () => {
  isPointerLocked = document.pointerLockElement === canvas;
  pointerHint.classList.toggle('hidden', isPointerLocked || state.phase === 'lobby' || state.phase === 'round_end');
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// ---------- Button Handlers ----------
createRoomBtn.addEventListener('click', async () => {
  sfx.unlock();
  sfx.click();
  createRoomBtn.disabled = true;
  try {
    const { peerId } = await net.host();
    state.localId = peerId;
    state.isHost = true;
    state.mode = 'online';
    state.phase = 'lobby';
    state.round = 1;
    state.players.clear();
    state.players.set(peerId, {
      id: peerId,
      charId: state.selectedCharId,
      customName: state.customName,
      customColor: state.customColor,
      role: 'prop',
      alive: true,
      score: 0,
      x: 0,
      y: 0,
      z: 10,
      yaw: 0,
      propType: null,
      propColor: null,
      locked: false,
    });
    openLobbyUI();
  } catch {
    // status already set
  } finally {
    createRoomBtn.disabled = false;
  }
});

joinRoomBtn.addEventListener('click', async () => {
  sfx.unlock();
  sfx.click();
  const code = roomCodeInput.value.trim().toUpperCase();
  if (code.length < 4) {
    setNetStatus('Enter a valid room code.', true);
    return;
  }
  joinRoomBtn.disabled = true;
  try {
    await net.join(code);
  } catch {
    // status already set
  } finally {
    joinRoomBtn.disabled = false;
  }
});

soloBtn.addEventListener('click', () => {
  sfx.unlock();
  sfx.click();
  state.mode = 'solo';
  state.isHost = true;
  state.localId = 'solo';
  state.round = 1;
  state.players.clear();
  state.players.set('solo', {
    id: 'solo',
    charId: state.selectedCharId,
    customName: state.customName,
    customColor: state.customColor,
    role: 'prop',
    alive: true,
    score: 0,
    x: 0,
    y: 0,
    z: 8,
    yaw: 0,
    propType: null,
    propColor: null,
    locked: false,
  });
  startRound();
});

copyLinkBtn.addEventListener('click', () => {
  sfx.click();
  const url = `${window.location.origin}${window.location.pathname}?room=${net.roomCode}`;
  navigator.clipboard?.writeText(url).catch(() => {});
  const old = copyLinkBtn.textContent;
  copyLinkBtn.textContent = 'Copied!';
  setTimeout(() => (copyLinkBtn.textContent = old), 1600);
});

startGameBtn.addEventListener('click', () => {
  sfx.click();
  startRound();
});

nextRoundBtn.addEventListener('click', () => {
  sfx.click();
  state.round += 1;
  startRound();
});

backLobbyBtn.addEventListener('click', () => {
  sfx.click();
  state.phase = 'lobby';
  roundEndOverlay.classList.add('hidden');
  podiumOverlay.classList.add('hidden');
  hud.classList.add('hidden');
  menuOverlay.classList.remove('hidden');
  broadcastState();
  renderLobby();
});

viewPodiumBtn.addEventListener('click', () => {
  sfx.click();
  showPodiumOverlay();
  if (state.mode === 'online') {
    net.broadcast({ type: 'show_podium', snapshot: buildLobbySnapshot() });
  }
});

newMatchBtn.addEventListener('click', () => {
  sfx.click();
  state.round = 1;
  state.hunterIndex = 0;
  for (const p of state.players.values()) p.score = 0;
  podiumOverlay.classList.add('hidden');
  startRound();
});

podiumLobbyBtn.addEventListener('click', () => {
  sfx.click();
  state.phase = 'lobby';
  state.round = 1;
  for (const p of state.players.values()) p.score = 0;
  podiumOverlay.classList.add('hidden');
  roundEndOverlay.classList.add('hidden');
  hud.classList.add('hidden');
  menuOverlay.classList.remove('hidden');
  broadcastState();
  renderLobby();
});

lobbyLeaveBtn.addEventListener('click', () => leaveToMenu());
leaveBtn.addEventListener('click', () => leaveToMenu());

function syncAudioButtons() {
  const mm = sfx.musicMuted;
  const muted = sfx.muted;
  [musicBtn, menuMusicBtn].forEach((b) => {
    b.textContent = mm ? '🚫' : '🎵';
    b.style.opacity = mm ? '0.6' : '1';
  });
  [muteBtn, menuMuteBtn].forEach((b) => {
    b.textContent = muted ? '🔇' : '🔊';
    b.style.opacity = muted ? '0.6' : '1';
  });
}

musicBtn.addEventListener('click', () => {
  sfx.toggleMusic();
  syncAudioButtons();
});

menuMusicBtn.addEventListener('click', () => {
  sfx.unlock();
  sfx.toggleMusic();
  syncAudioButtons();
});

muteBtn.addEventListener('click', () => {
  sfx.toggleMute();
  syncAudioButtons();
});

menuMuteBtn.addEventListener('click', () => {
  sfx.unlock();
  sfx.toggleMute();
  syncAudioButtons();
});

tauntBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  tryTaunt();
});

hangBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  tryToggleHang();
});

tauntSoundBar.addEventListener('click', (e) => {
  e.stopPropagation();
  const btn = e.target.closest('.emote-btn');
  if (btn && !btn.disabled) tryTaunt(Number(btn.dataset.taunt));
});

hpPenaltyToggle.addEventListener('change', () => {
  if (!state.isHost) return;
  state.hpPenaltyEnabled = hpPenaltyToggle.checked;
  broadcastState();
});

twoHuntersToggle.addEventListener('change', () => {
  if (!state.isHost) return;
  state.twoHuntersEnabled = twoHuntersToggle.checked;
  broadcastState();
});

disableRudeTauntToggle.addEventListener('change', () => {
  if (!state.isHost) return;
  state.disableRudeTaunt = disableRudeTauntToggle.checked;
  broadcastState();
});

tauntParticlesToggle.addEventListener('change', () => {
  if (!state.isHost) return;
  state.tauntParticles = tauntParticlesToggle.checked;
  broadcastState();
});

disablePropSprintToggle.addEventListener('change', () => {
  if (!state.isHost) return;
  state.disablePropSprint = disablePropSprintToggle.checked;
  broadcastState();
});

roundsPicker.addEventListener('click', (e) => {
  if (!state.isHost) return;
  const btn = e.target.closest('.map-chip');
  if (!btn) return;
  sfx.click();
  state.totalRounds = Number(btn.dataset.rounds);
  roundsPicker.querySelectorAll('.map-chip').forEach((b) => {
    b.classList.toggle('active', b === btn);
  });
  broadcastState();
});

prepSlider.addEventListener('input', () => {
  if (!state.isHost) return;
  const val = Math.max(5, Math.min(60, Number(prepSlider.value) || 25));
  state.prepTime = val;
  prepSliderVal.textContent = `${val}s`;
  broadcastState();
});

autoTauntSlider.addEventListener('input', () => {
  if (!state.isHost) return;
  const val = Math.max(0, Math.min(60, Number(autoTauntSlider.value) || 0));
  state.autoTauntInterval = val;
  autoTauntSliderVal.textContent = val <= 0 ? 'OFF' : `${val}s`;
  broadcastState();
});

tauntCooldownSlider.addEventListener('input', () => {
  if (!state.isHost) return;
  const val = Math.max(0, Math.min(30, Number(tauntCooldownSlider.value) || 0));
  state.tauntCooldownTime = val;
  tauntCooldownSliderVal.textContent = `${val}s`;
  broadcastState();
});

ammoSlider.addEventListener('input', () => {
  if (!state.isHost) return;
  const val = Math.max(1, Math.min(500, Number(ammoSlider.value) || 50));
  state.maxAmmo = val;
  ammoSliderVal.textContent = String(val);
  broadcastState();
});

reloadSlider.addEventListener('input', () => {
  if (!state.isHost) return;
  const val = Math.max(0.5, Math.min(5, Math.round(Number(reloadSlider.value) * 10) / 10 || 0.5));
  state.reloadTime = val;
  reloadSliderVal.textContent = `${val.toFixed(1)}s`;
  broadcastState();
});

entryMapPicker.addEventListener('click', (e) => {
  const btn = e.target.closest('.map-chip');
  if (!btn) return;
  sfx.click();
  switchMap(btn.dataset.map);
});

lobbyMapPicker.addEventListener('click', (e) => {
  if (!state.isHost) return;
  const btn = e.target.closest('.map-chip');
  if (!btn) return;
  sfx.click();
  switchMap(btn.dataset.map);
  broadcastState();
});

specPrevBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  cycleSpectate(-1);
});

specNextBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  cycleSpectate(1);
});

function leaveToMenu(statusMsg = '') {
  document.exitPointerLock?.();
  net.destroy();
  for (const id of [...remoteVisuals.keys()]) removeRemoteVisuals(id);
  if (local.localAvatar) {
    scene.remove(local.localAvatar);
    local.localAvatar = null;
  }
  state.players.clear();
  state.mode = 'menu';
  state.phase = 'lobby';
  state.round = 1;
  hud.classList.add('hidden');
  blindfoldOverlay.classList.add('hidden');
  deathOverlay.classList.add('hidden');
  endFinalKillCam();
  roundEndOverlay.classList.add('hidden');
  entryControls.classList.remove('hidden');
  lobbyPanel.classList.add('hidden');
  menuOverlay.classList.remove('hidden');
  setNetStatus(statusMsg, Boolean(statusMsg));
  renderCharacterGrid();
}

// ---------- Custom Character UI ----------
customNameInput.value = state.customName;

function syncLocalCustomSelection() {
  const me = state.players.get(state.localId);
  if (me) {
    me.charId = state.selectedCharId;
    me.customName = state.customName;
    me.customColor = state.customColor;
  }
  if (state.mode === 'online') {
    if (state.isHost) {
      broadcastState();
      renderLobby();
    } else {
      net.sendToHost({
        type: 'select_char',
        charId: state.selectedCharId,
        customName: state.customName,
        customColor: state.customColor,
      });
    }
  }
  renderCharacterGrid();
}

customCharBtn.addEventListener('click', () => {
  sfx.click();
  state.selectedCharId = 'custom';
  customCharBtn.classList.add('active');
  customCharFields.classList.remove('hidden');
  customNameInput.focus();
  syncLocalCustomSelection();
});

customNameInput.addEventListener('input', () => {
  state.customName = customNameInput.value.trim().slice(0, 16);
  localStorage.setItem('qahwa_custom_name', state.customName);
  if (state.selectedCharId === 'custom') syncLocalCustomSelection();
});

colorSwatches.addEventListener('click', (e) => {
  const sw = e.target.closest('.swatch');
  if (!sw) return;
  sfx.click();
  state.customColor = sw.dataset.color;
  localStorage.setItem('qahwa_custom_color', state.customColor);
  colorSwatches.querySelectorAll('.swatch').forEach((b) => b.classList.toggle('active', b === sw));
  if (state.selectedCharId === 'custom') syncLocalCustomSelection();
});

// Auto-fill ?room=CODE from invite link
const urlRoom = new URLSearchParams(window.location.search).get('room');
if (urlRoom) {
  roomCodeInput.value = urlRoom.toUpperCase().slice(0, 5);
  setNetStatus(`Invite loaded for room ${roomCodeInput.value} — pick a character and press Join!`);
}

renderCharacterGrid();

// ---------- Main Loop ----------
let prevTime = performance.now();
let netSyncAccum = 0;

function animate(now) {
  requestAnimationFrame(animate);
  const rawDt = Math.min(0.05, (now - prevTime) / 1000);
  prevTime = now;

  // Slow-motion time scale during the Final Shot kill cam!
  const timeScale = killCam?.active ? 0.22 : 1.0;
  const dt = rawDt * timeScale;

  if (killCam?.active) {
    killCam.elapsed += rawDt;
    const p = Math.min(1, killCam.elapsed / killCam.duration);
    // Smooth dramatic camera orbit around the impact point from shooter's angle
    const angle = Math.atan2(killCam.from.x - killCam.to.x, killCam.from.z - killCam.to.z) + p * 1.15;
    const dist = THREE.MathUtils.lerp(5.8, 3.1, p);
    const camPos = new THREE.Vector3(
      killCam.to.x + Math.sin(angle) * dist,
      killCam.to.y + THREE.MathUtils.lerp(1.9, 1.15, p),
      killCam.to.z + Math.cos(angle) * dist
    );
    camera.position.lerp(camPos, 0.14);
    camera.lookAt(killCam.to);
    syncRemoteVisuals(dt);
  } else if (state.phase === 'lobby' || state.phase === 'round_end') {
    const t = now * 0.00018;
    camera.position.set(Math.sin(t) * 18.5, 9.5, Math.cos(t) * 18.5);
    camera.lookAt(0, 2.0, 0);
  } else {
    updatePlaying(dt);
  }

  // Animate particles
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.life -= dt;
    p.vel.y -= 10 * dt;
    p.mesh.position.addScaledVector(p.vel, dt);
    p.mesh.scale.setScalar(Math.max(0.01, p.life));
    if (p.life <= 0) {
      scene.remove(p.mesh);
      particles.splice(i, 1);
    }
  }

  // Animate laser beams
  for (let i = beams.length - 1; i >= 0; i--) {
    const b = beams[i];
    b.life -= dt;
    b.line.material.opacity = Math.max(0, b.life / 0.16);
    if (b.life <= 0) {
      scene.remove(b.line);
      b.line.geometry.dispose();
      b.line.material.dispose();
      beams.splice(i, 1);
    }
  }

  // Animate flying bullet tracers from rifle muzzle
  for (let i = tracers.length - 1; i >= 0; i--) {
    const tr = tracers[i];
    tr.t += dt / tr.duration;
    if (tr.t >= 1) {
      scene.remove(tr.mesh);
      tr.mesh.geometry.dispose();
      tr.mesh.material.dispose();
      tracers.splice(i, 1);
    } else {
      tr.mesh.position.lerpVectors(tr.from, tr.to, tr.t);
    }
  }

  // Muzzle flash timer
  if (muzzleFlashTimer > 0) {
    muzzleFlashTimer -= dt;
    if (muzzleFlashTimer <= 0) fpMuzzleFlash.visible = false;
  }

  // Keep 3D Web Audio listener synced to camera position & look direction (directional taunt audio!)
  const camFwd = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion);
  const camUp = new THREE.Vector3(0, 1, 0).applyQuaternion(camera.quaternion);
  sfx.updateListener(camera.position, camFwd, camUp);

  renderer.render(scene, camera);
}

// Spring-arm camera collision: pulls third-person camera forward if a wall/building blocks the view!
function computeSafeCameraPos(target, desiredPos, minDist = 0.85) {
  const dir = desiredPos.clone().sub(target);
  const fullDist = dir.length();
  if (fullDist < 0.001) return desiredPos;
  dir.divideScalar(fullDist);

  let closestT = fullDist;
  const pad = 0.32;

  // Clip against tall interior walls & building colliders using slab ray-AABB test
  for (const c of map.colliders) {
    if (c.maxY < 1.8) continue;
    const minX = c.minX - pad;
    const maxX = c.maxX + pad;
    const minY = -0.5;
    const maxY = c.maxY + 0.2;
    const minZ = c.minZ - pad;
    const maxZ = c.maxZ + pad;

    let tmin = 0;
    let tmax = closestT;

    const invX = Math.abs(dir.x) > 1e-6 ? 1 / dir.x : 1e9;
    let t1 = (minX - target.x) * invX;
    let t2 = (maxX - target.x) * invX;
    if (t1 > t2) [t1, t2] = [t2, t1];
    tmin = Math.max(tmin, t1);
    tmax = Math.min(tmax, t2);
    if (tmin > tmax) continue;

    const invY = Math.abs(dir.y) > 1e-6 ? 1 / dir.y : 1e9;
    t1 = (minY - target.y) * invY;
    t2 = (maxY - target.y) * invY;
    if (t1 > t2) [t1, t2] = [t2, t1];
    tmin = Math.max(tmin, t1);
    tmax = Math.min(tmax, t2);
    if (tmin > tmax) continue;

    const invZ = Math.abs(dir.z) > 1e-6 ? 1 / dir.z : 1e9;
    t1 = (minZ - target.z) * invZ;
    t2 = (maxZ - target.z) * invZ;
    if (t1 > t2) [t1, t2] = [t2, t1];
    tmin = Math.max(tmin, t1);
    tmax = Math.min(tmax, t2);
    if (tmin > tmax) continue;

    if (tmin > 0 && tmin < closestT) {
      closestT = tmin;
    }
  }

  const safeDist = Math.max(minDist, closestT);
  const res = target.clone().addScaledVector(dir, safeDist);
  const b = map.bounds - 0.12;
  res.x = THREE.MathUtils.clamp(res.x, -b, b);
  res.z = THREE.MathUtils.clamp(res.z, -b, b);
  res.y = Math.max(0.75, res.y);
  return res;
}

function updatePlaying(dt) {
  const me = state.players.get(state.localId);
  if (!me) return;

  if (local.shootCooldown > 0) local.shootCooldown -= dt;
  if (local.emoteCooldown > 0) local.emoteCooldown = Math.max(0, local.emoteCooldown - dt);
  if (local.tauntCooldown > 0) {
    local.tauntCooldown = Math.max(0, local.tauntCooldown - dt);
    updatePhaseUI();
  }
  if (local.rifleRecoil > 0) {
    local.rifleRecoil = Math.max(0, local.rifleRecoil - dt * 6.5);
  }
  if (fpRifle.visible) {
    const t = performance.now() * 0.0025;
    fpRifle.position.set(
      0.32 + Math.sin(t) * 0.006,
      -0.26 + Math.cos(t * 2) * 0.005,
      -0.44 + local.rifleRecoil * 0.11
    );
    fpRifle.rotation.x = local.rifleRecoil * 0.14;
  }

  // Host timer tick
  if (state.isHost && state.mode === 'online') {
    state.phaseTimeLeft -= dt;
    const sec = Math.ceil(state.phaseTimeLeft);
    if (sec !== state.lastTickSec && sec > 0 && sec <= 5) {
      state.lastTickSec = sec;
      sfx.tick();
    }
    if (state.phase === 'hiding' && state.phaseTimeLeft <= 0) {
      state.phase = 'hunting';
      state.phaseTimeLeft = HUNT_DURATION;
      state.lastTickSec = -1;
      state.lastFeverTauntSec = -1;
      state.autoTauntAccum = 0;
      sfx.huntStart();
      net.broadcast({ type: 'hunt_start' });
    } else if (state.phase === 'hunting' && state.autoTauntInterval > 0 && state.phaseTimeLeft > 0) {
      state.autoTauntAccum += dt;
      if (state.autoTauntAccum >= state.autoTauntInterval) {
        state.autoTauntAccum = 0;
        const aliveProps = [...state.players.values()].filter((p) => p.role === 'prop' && p.alive);
        if (aliveProps.length > 0) {
          const picked = aliveProps[Math.floor(Math.random() * aliveProps.length)];
          triggerTauntEvent(picked.id);
        }
      }
    } else if (state.phase === 'hunting' && state.phaseTimeLeft <= 0) {
      finishRound('props');
    }
    updatePhaseUI();
  } else if (state.mode === 'online') {
    state.phaseTimeLeft = Math.max(0, state.phaseTimeLeft - dt);
    if (state.phase === 'hunting' && state.autoTauntInterval > 0) {
      state.autoTauntAccum = Math.min(state.autoTauntInterval, state.autoTauntAccum + dt);
    }
    updatePhaseUI();
  }

  const isSpectating = me.role === 'prop' && !me.alive && state.phase === 'hunting';
  if (isSpectating) {
    const target = getSpectateTarget();
    if (target) {
      const camDir = new THREE.Vector3(
        Math.sin(local.yaw) * Math.cos(local.pitch),
        Math.sin(local.pitch),
        Math.cos(local.yaw) * Math.cos(local.pitch)
      );
      const focus = new THREE.Vector3(target.x, target.y + 1.2, target.z);
      const rawDesired = focus.clone().addScaledVector(camDir, 4.8);
      const safePos = computeSafeCameraPos(focus, rawDesired, 1.0);
      camera.position.lerp(safePos, 0.22);
      camera.lookAt(focus);
    }
    syncRemoteVisuals(dt);

    // Keep broadcasting state even when the Host dies and is spectating!
    netSyncAccum += dt;
    if (state.isHost && state.mode === 'online' && netSyncAccum >= 0.033) {
      netSyncAccum = 0;
      broadcastState();
    }
    return;
  }

  // Freeroam scout camera when disguised (V) — prop stays completely frozen & hidden!
  if (me.role === 'prop' && me.alive && local.freeCam) {
    const euler = new THREE.Euler(-local.pitch, local.yaw, 0, 'YXZ');
    camera.quaternion.setFromEuler(euler);
    const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion);
    const right = new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion);
    const fly = new THREE.Vector3();
    if (keys['KeyW'] || keys['ArrowUp']) fly.add(fwd);
    if (keys['KeyS'] || keys['ArrowDown']) fly.sub(fwd);
    if (keys['KeyD'] || keys['ArrowRight']) fly.add(right);
    if (keys['KeyA'] || keys['ArrowLeft']) fly.sub(right);
    if (keys['Space']) fly.y += 1;
    if (keys['ShiftLeft'] || keys['ShiftRight']) fly.y -= 1;
    if (fly.lengthSq() > 0) {
      fly.normalize();
      local.freeCamPos.addScaledVector(fly, 9.5 * dt);
      local.freeCamPos.x = THREE.MathUtils.clamp(local.freeCamPos.x, -map.bounds, map.bounds);
      local.freeCamPos.z = THREE.MathUtils.clamp(local.freeCamPos.z, -map.bounds, map.bounds);
      local.freeCamPos.y = THREE.MathUtils.clamp(local.freeCamPos.y, 0.7, 9.5);
    }
    camera.position.copy(local.freeCamPos);
    syncRemoteVisuals(dt);

    // Keep networking running while scouting in freecam
    netSyncAccum += dt;
    if (state.mode === 'online' && netSyncAccum >= 0.033) {
      netSyncAccum = 0;
      if (state.isHost) {
        broadcastState();
      } else {
        net.sendToHost({
          type: 'player_update',
          x: Number(me.x.toFixed(2)),
          y: Number(me.y.toFixed(2)),
          z: Number(me.z.toFixed(2)),
          yaw: Number(me.yaw.toFixed(2)),
          propType: me.propType,
          propColor: me.propColor,
          locked: me.locked,
        });
      }
    }
    return;
  }

  const frozen = (me.role === 'hunter' && state.phase === 'hiding') || local.hanging;
  const move = new THREE.Vector3();
  if (!frozen) {
    if (keys['KeyW'] || keys['ArrowUp']) move.z -= 1;
    if (keys['KeyS'] || keys['ArrowDown']) move.z += 1;
    if (keys['KeyA'] || keys['ArrowLeft']) move.x -= 1;
    if (keys['KeyD'] || keys['ArrowRight']) move.x += 1;
  }

  const canSprint = me.role === 'hunter' || !state.disablePropSprint;
  const feverBoost = isFeverActive() && me.role === 'hunter' ? 1.2 : 1.0;
  const speed = (canSprint && (keys['ShiftLeft'] || keys['ShiftRight']) ? 7.4 : 4.8) * (me.role === 'hunter' ? 1.04 : 1.0) * feverBoost;
  if (me.role === 'prop' && me.alive && !local.hanging && isLeftMouseHeld) {
    local.propYaw += dt * 2.8;
  }
  if (move.lengthSq() > 0) {
    move.normalize().applyAxisAngle(new THREE.Vector3(0, 1, 0), local.yaw);
    local.pos.x += move.x * speed * dt;
    local.pos.z += move.z * speed * dt;

    if (!local.locked || me.role === 'hunter') {
      local.propYaw = Math.atan2(move.x, move.z);
    }

    local.stepTimer -= dt;
    if (local.grounded && local.stepTimer <= 0) {
      local.stepTimer = 0.36;
      sfx.step();
    }
  }

  // Jump, gravity & climbing onto tables / counters / stalls / props (skipped while hung on wall!)
  const prevY = local.pos.y;
  if (local.hanging) {
    local.velY = 0;
    local.grounded = true;
  } else {
    if (!frozen && keys['Space'] && local.grounded) {
      local.velY = 9.2;
      local.grounded = false;
      sfx.jump();
    }
    local.velY -= GRAVITY * dt;
    local.pos.y += local.velY * dt;

    resolveCollisions(local.pos);

    const groundY = getGroundHeightAt(local.pos.x, local.pos.z, prevY);
    if (local.pos.y <= groundY && local.velY <= 0) {
      local.pos.y = groundY;
      local.velY = 0;
      local.grounded = true;
    } else if (local.pos.y > groundY + 0.02) {
      local.grounded = false;
    }
  }

  // Sync local state record (Hunter faces forward away from camera along -Z -> yaw + PI)
  me.x = local.pos.x;
  me.y = local.pos.y;
  me.z = local.pos.z;
  me.yaw = me.role === 'hunter' ? local.yaw + Math.PI : local.propYaw;
  me.propType = local.propType;
  me.propColor = local.propColor;
  me.locked = local.locked;

  // Position local avatar mesh & camera
  if (local.localAvatar) {
    local.localAvatar.position.copy(local.pos);
    local.localAvatar.rotation.y = me.yaw;
    local.localAvatar.visible = me.role === 'prop' && me.alive;
  }

  if (me.role === 'hunter') {
    // First-person camera
    camera.position.set(local.pos.x, local.pos.y + 1.56, local.pos.z);
    const euler = new THREE.Euler(-local.pitch, local.yaw, 0, 'YXZ');
    camera.quaternion.setFromEuler(euler);
  } else {
    // Third-person orbit camera
    const camDir = new THREE.Vector3(
      Math.sin(local.yaw) * Math.cos(local.pitch),
      Math.sin(local.pitch),
      Math.cos(local.yaw) * Math.cos(local.pitch)
    );
    const target = new THREE.Vector3(local.pos.x, local.pos.y + (local.hanging ? 0.58 : 1.15), local.pos.z);
    const rawDesired = target.clone().addScaledVector(camDir, local.orbitDist);
    const safePos = computeSafeCameraPos(target, rawDesired, 0.9);
    camera.position.lerp(safePos, 0.32);
    camera.lookAt(target);
  }

  updateAimedProp();
  syncRemoteVisuals(dt);

  // Network sync at ~30 Hz for smooth Hunter & Prop motion
  netSyncAccum += dt;
  if (state.mode === 'online' && netSyncAccum >= 0.033) {
    netSyncAccum = 0;
    hpPenaltyToggle.checked = state.hpPenaltyEnabled;
  hpPenaltyToggle.disabled = !state.isHost;
  hpPenaltyToggle.closest('.lobby-option')?.classList.toggle('disabled', !state.isHost);

  twoHuntersToggle.checked = state.twoHuntersEnabled;
  twoHuntersToggle.disabled = !state.isHost;
  twoHuntersToggle.closest('.lobby-option')?.classList.toggle('disabled', !state.isHost);

  disableRudeTauntToggle.checked = state.disableRudeTaunt;
  disableRudeTauntToggle.disabled = !state.isHost;
  disableRudeTauntToggle.closest('.lobby-option')?.classList.toggle('disabled', !state.isHost);

  tauntParticlesToggle.checked = state.tauntParticles;
  tauntParticlesToggle.disabled = !state.isHost;
  tauntParticlesToggle.closest('.lobby-option')?.classList.toggle('disabled', !state.isHost);

  disablePropSprintToggle.checked = state.disablePropSprint;
  disablePropSprintToggle.disabled = !state.isHost;
  disablePropSprintToggle.closest('.lobby-option')?.classList.toggle('disabled', !state.isHost);

  roundsPicker.querySelectorAll('.map-chip').forEach((btn) => {
    btn.classList.toggle('active', Number(btn.dataset.rounds) === state.totalRounds);
    btn.disabled = !state.isHost;
  });

  prepSlider.value = String(state.prepTime);
  prepSliderVal.textContent = `${state.prepTime}s`;
  prepSlider.disabled = !state.isHost;

  autoTauntSlider.value = String(state.autoTauntInterval);
  autoTauntSliderVal.textContent = state.autoTauntInterval <= 0 ? 'OFF' : `${state.autoTauntInterval}s`;
  autoTauntSlider.disabled = !state.isHost;

  tauntCooldownSlider.value = String(state.tauntCooldownTime);
  tauntCooldownSliderVal.textContent = `${state.tauntCooldownTime}s`;
  tauntCooldownSlider.disabled = !state.isHost;

  ammoSlider.value = String(state.maxAmmo);
  ammoSliderVal.textContent = String(state.maxAmmo);
  ammoSlider.disabled = !state.isHost;

  reloadSlider.value = String(state.reloadTime);
  reloadSliderVal.textContent = `${state.reloadTime.toFixed(1)}s`;
  reloadSlider.disabled = !state.isHost;

  lobbyMapPicker.querySelectorAll('.map-chip').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.map === state.mapId);
    btn.disabled = !state.isHost;
  });

  if (state.isHost) {
      broadcastState();
    } else {
      net.sendToHost({
        type: 'player_update',
        x: Number(me.x.toFixed(2)),
        y: Number(me.y.toFixed(2)),
        z: Number(me.z.toFixed(2)),
        yaw: Number(me.yaw.toFixed(2)),
        propType: me.propType,
        propColor: me.propColor,
        locked: me.locked,
      });
    }
  }
}

requestAnimationFrame(animate);
