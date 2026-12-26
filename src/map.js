import * as THREE from 'three';
import { createPropMesh, PROP_DEFS } from './props.js';

export const MAPS = [
  { id: 'street', name: 'La Rue du Café' },
  { id: 'karantika', name: 'Karantika Shop' },
  { id: 'superette', name: 'Supérette' },
  { id: 'tabac', name: 'Bureau de Tabac' },
  { id: 'cyber', name: 'Cyber Café' },
  { id: 'billard', name: 'Sala ta3 Billard' },
  { id: 'jeux', name: 'Salon de Jeux' },
  { id: 'hafaf', name: 'El 7afaf' },
  { id: 'ghaba', name: 'El Ghaba' },
  { id: 'swamp', name: 'El Moustan9a3' },
];

function makeZelligeTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#efe4cf';
  ctx.fillRect(0, 0, 256, 256);

  const colors = ['#1e4fa8', '#239c80', '#c85a32', '#e4a83b'];
  for (let y = 0; y < 4; y++) {
    for (let x = 0; x < 4; x++) {
      const cx = x * 64 + 32;
      const cy = y * 64 + 32;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = colors[(x + y) % colors.length];
      ctx.fillRect(-16, -16, 32, 32);
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = '#fbf5e8';
      ctx.fillRect(-10, -10, 20, 20);
      ctx.restore();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeCobbleTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#cbb796';
  ctx.fillRect(0, 0, 256, 256);
  const stones = ['#dbc8a8', '#cfb996', '#e2d2b7', '#c4ae8a'];
  for (let r = 0; r < 8; r++) {
    const offset = (r % 2) * 16;
    for (let col = -1; col < 9; col++) {
      ctx.fillStyle = stones[(r * 7 + col * 3 + 16) % stones.length];
      ctx.beginPath();
      ctx.roundRect(col * 32 + offset + 2, r * 32 + 2, 28, 28, 5);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(14, 14);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeCheckerTexture(a = '#f5ead6', b = '#d2b48c', repeat = 10) {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = a;
  ctx.fillRect(0, 0, 128, 128);
  ctx.fillStyle = b;
  ctx.fillRect(0, 0, 64, 64);
  ctx.fillRect(64, 64, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat, repeat);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeAwningTexture(stripeA = '#1e4fa8', stripeB = '#fbf5e8') {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 64;
  const ctx = c.getContext('2d');
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = i % 2 === 0 ? stripeA : stripeB;
    ctx.fillRect(i * 16, 0, 16, 64);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeSignTexture(text, bg = '#c83e26', fg = '#ffe484', sub = 'HARISSA • CUMIN • PAIN') {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 144;
  const ctx = c.getContext('2d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 144);
  ctx.strokeStyle = fg;
  ctx.lineWidth = 8;
  ctx.strokeRect(10, 10, 492, 124);
  ctx.fillStyle = fg;
  ctx.font = '800 66px "Fredoka", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 256, 60);
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 22px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(sub, 256, 110);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function buildMap(scene, mapId = 'street', seed = 1337) {
  if (mapId === 'karantika') {
    return buildKarantikaShopMap(scene, seed);
  }
  if (mapId === 'superette') {
    return buildSuperetteMap(scene, seed);
  }
  if (mapId === 'tabac') {
    return buildBureauTabacMap(scene, seed);
  }
  if (mapId === 'cyber') {
    return buildCyberCafeMap(scene, seed);
  }
  if (mapId === 'billard') {
    return buildBillardHallMap(scene, seed);
  }
  if (mapId === 'jeux') {
    return buildSalonDeJeuxMap(scene, seed);
  }
  if (mapId === 'hafaf') {
    return buildEl7afafMap(scene, seed);
  }
  if (mapId === 'ghaba') {
    return buildElGhabaMap(scene, seed);
  }
  if (mapId === 'swamp') {
    return buildElMoustan9a3Map(scene, seed);
  }
  return buildAlgerianStreetMap(scene, seed);
}

// Seeded deterministic PRNG so host & all guests generate the exact same randomized props!
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function scatterRandomProps(group, worldProps, colliders, bounds, avoidPoints, pool, colorChoices, count, seed) {
  const rng = mulberry32(seed);
  const placed = worldProps.map((w) => ({
    x: w.position.x,
    z: w.position.z,
    r: (PROP_DEFS[w.userData?.propType]?.radius ?? 0.5) + 0.25,
  }));

  let attempts = 0;
  let added = 0;
  while (added < count && attempts < count * 22) {
    attempts += 1;
    const type = pool[Math.floor(rng() * pool.length)];
    const def = PROP_DEFS[type];
    if (!def) continue;
    const r = def.radius + 0.35;
    const x = (rng() * 2 - 1) * (bounds - 1.2);
    const z = (rng() * 2 - 1) * (bounds - 1.2);

    // Avoid colliders
    let blocked = false;
    for (const c of colliders) {
      if (x + r > c.minX && x - r < c.maxX && z + r > c.minZ && z - r < c.maxZ) {
        blocked = true;
        break;
      }
    }
    if (blocked) continue;

    // Avoid player spawns
    for (const sp of avoidPoints) {
      const dx = x - sp.x;
      const dz = z - sp.z;
      if (dx * dx + dz * dz < 1.8 * 1.8) {
        blocked = true;
        break;
      }
    }
    if (blocked) continue;

    // Avoid overlapping existing props
    for (const p of placed) {
      const dx = x - p.x;
      const dz = z - p.z;
      const minD = r + p.r;
      if (dx * dx + dz * dz < minD * minD) {
        blocked = true;
        break;
      }
    }
    if (blocked) continue;

    const rotY = rng() * Math.PI * 2;
    const color = colorChoices[Math.floor(rng() * colorChoices.length)];
    const mesh = createPropMesh(type, color);
    mesh.position.set(x, 0, z);
    mesh.rotation.y = rotY;
    mesh.userData = {
      isWorldProp: true,
      propId: worldProps.length,
      propType: type,
      propLabel: def.label,
      variantColor: color,
    };
    mesh.traverse((child) => {
      if (child.isMesh) child.userData.worldPropRef = mesh;
    });
    group.add(mesh);
    worldProps.push(mesh);
    placed.push({ x, z, r });
    added += 1;
  }
}

function placeProps(group, worldProps, placements) {
  placements.forEach(([type, x, yOrZ, zOrRot, rotOrColor, maybeColor], idx) => {
    // Support both [type, x, z, rotY, color] (y=0) and [type, x, y, z, rotY, color]
    let y = 0;
    let z = yOrZ;
    let rotY = zOrRot ?? 0;
    let color = rotOrColor ?? null;
    if (placements._withY) {
      y = yOrZ;
      z = zOrRot;
      rotY = rotOrColor ?? 0;
      color = maybeColor ?? null;
    }

    const def = PROP_DEFS[type];
    const mesh = createPropMesh(type, color);
    mesh.position.set(x, y, z);
    mesh.rotation.y = rotY;
    mesh.userData = {
      isWorldProp: true,
      propId: idx,
      propType: type,
      propLabel: def.label,
      variantColor: color,
    };
    mesh.traverse((child) => {
      if (child.isMesh) {
        child.userData.worldPropRef = mesh;
      }
    });
    group.add(mesh);
    worldProps.push(mesh);
  });
}

function buildElMoustan9a3Map(scene, seed = 1337) {
  const group = new THREE.Group();
  const colliders = [];
  const worldProps = [];

  const addBox = (w, h, d, x, y, z, color, collide = true, roughness = 0.88) => {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      new THREE.MeshStandardMaterial({ color, roughness, metalness: 0.05 })
    );
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
    if (collide) {
      colliders.push({
        minX: x - w / 2,
        maxX: x + w / 2,
        minZ: z - d / 2,
        maxZ: z + d / 2,
        maxY: y + h / 2,
      });
    }
    return mesh;
  };

  // Shallow muddy olive-teal swamp water base
  const water = new THREE.Mesh(
    new THREE.PlaneGeometry(52, 52),
    new THREE.MeshStandardMaterial({
      color: 0x2c5646,
      roughness: 0.25,
      metalness: 0.22,
    })
  );
  water.rotation.x = -Math.PI / 2;
  water.receiveShadow = true;
  group.add(water);

  // Muddy mossy earth patches / islands
  const mudMat = new THREE.MeshStandardMaterial({ color: 0x4b5c34, roughness: 0.94 });
  [
    [0, 0, 7.2], [-10.5, -8.5, 6.2], [10.5, -8.5, 6.0],
    [-10.5, 9.2, 5.8], [10.5, 9.2, 5.8],
  ].forEach(([ix, iz, r]) => {
    const island = new THREE.Mesh(new THREE.CylinderGeometry(r, r + 0.6, 0.14, 14), mudMat);
    island.position.set(ix, 0.01, iz);
    island.receiveShadow = true;
    group.add(island);
  });

  // Raised Wooden Boardwalk Cross-Paths (climbable slightly above water!)
  addBox(3.4, 0.22, 34, 0, 0.11, 0, 0x6b4b2e, true, 0.85);
  addBox(34, 0.22, 3.4, 0, 0.11, 0, 0x6b4b2e, true, 0.85);

  // Perimeter dark marsh bank / mossy hedges
  const wallH = 2.8;
  addBox(42, wallH, 1.0, 0, wallH / 2, -20.5, 0x284028);
  addBox(42, wallH, 1.0, 0, wallH / 2, 20.5, 0x284028);
  addBox(1.0, wallH, 42, -20.5, wallH / 2, 0, 0x284028);
  addBox(1.0, wallH, 42, 20.5, wallH / 2, 0, 0x284028);

  // Glowing "EL MOUSTAN9A3" wooden marsh sign arch
  addBox(0.38, 3.8, 0.38, -5.0, 1.9, -15.5, 0x4f3522, true);
  addBox(0.38, 3.8, 0.38, 5.0, 1.9, -15.5, 0x4f3522, true);
  const signMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(9.8, 2.3),
    new THREE.MeshStandardMaterial({
      map: makeSignTexture('EL MOUSTAN9A3', '#1e382a', '#b7f57a', 'MARAIS • BRUME • GRENOUILLES'),
      emissive: 0x163620,
      emissiveIntensity: 0.72,
      roughness: 0.45,
    })
  );
  signMesh.position.set(0, 3.6, -15.2);
  group.add(signMesh);

  // Wooden swamp cabin hut on the northwest island (climbable dock porch!)
  addBox(6.2, 3.2, 5.2, -11.5, 1.6, -10.5, 0x4f3825, true, 0.9);
  addBox(6.9, 0.38, 5.8, -11.5, 3.35, -10.5, 0x2d4226, false, 0.9);

  // Crooked cypress / willow swamp trees
  const addSwampTree = (x, z, scale = 1) => {
    const tg = new THREE.Group();
    tg.position.set(x, 0, z);
    tg.scale.setScalar(scale);
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.2, 0.46, 4.0, 8),
      new THREE.MeshStandardMaterial({ color: 0x4a3828, roughness: 0.96 })
    );
    trunk.position.y = 2.0;
    trunk.rotation.z = (Math.sin(x) * 0.09);
    trunk.castShadow = true;
    tg.add(trunk);

    const canopy = new THREE.Mesh(
      new THREE.DodecahedronGeometry(1.75, 1),
      new THREE.MeshStandardMaterial({ color: 0x355e36, roughness: 0.92 })
    );
    canopy.scale.set(1.25, 0.68, 1.15);
    canopy.position.y = 4.2;
    canopy.castShadow = true;
    tg.add(canopy);
    group.add(tg);
    colliders.push({
      minX: x - 0.42 * scale,
      maxX: x + 0.42 * scale,
      minZ: z - 0.42 * scale,
      maxZ: z + 0.42 * scale,
      maxY: 4.5 * scale,
    });
  };

  [
    [-15.8, -4.5, 1.1], [-15.2, 11.2, 1.2], [15.5, -14.0, 1.15],
    [15.8, -2.8, 1.05], [15.2, 11.8, 1.1], [-6.8, -14.5, 0.95],
    [6.8, -13.8, 1.0], [-6.5, 14.5, 1.05], [6.5, 14.5, 1.0],
  ].forEach(([tx, tz, sc]) => addSwampTree(tx, tz, sc));

  // Glowing green-yellow firefly orbs floating above the marsh
  const fireflyMat = new THREE.MeshBasicMaterial({ color: 0xc8ff70 });
  const ffGeo = new THREE.SphereGeometry(0.11, 6, 6);
  [
    [-4.5, 1.8, -4.2], [4.8, 2.2, -3.8], [-5.2, 1.6, 5.4],
    [5.0, 2.0, 4.9], [-12.0, 2.3, 2.5], [12.0, 1.9, -2.2],
  ].forEach(([fx, fy, fz]) => {
    const f = new THREE.Mesh(ffGeo, fireflyMat);
    f.position.set(fx, fy, fz);
    group.add(f);
  });

  // Curated swamp props + Wall Frames
  const placements = [
    ['lily_pad', -4.8, 0.01, -4.8, 0.2, 0x2e8b57],
    ['lily_pad', 4.8, 0.01, -4.8, 1.1, 0x3b8c52],
    ['lily_pad', -4.8, 0.01, 4.8, 2.0, 0x2e8b57],
    ['lily_pad', 4.8, 0.01, 4.8, 0.5, 0x267547],
    ['swamp_frog', -4.8, 0.06, -4.8, 0.5, 0x4db848],
    ['swamp_frog', 4.8, 0.06, 4.8, -0.8, 0x3b9c4a],
    ['swamp_lantern', -2.0, 0.22, -6.5, 0],
    ['swamp_lantern', 2.0, 0.22, -6.5, 0],
    ['swamp_lantern', -2.0, 0.22, 6.5, 0],
    ['swamp_lantern', 2.0, 0.22, 6.5, 0],
    ['reed_bundle', -7.2, 0, -2.5, 0.1],
    ['reed_bundle', 7.2, 0, 2.5, 0.4],
    ['wooden_barrel', -10.5, 0.08, -7.2, 0],
    ['camping_tent', 10.8, 0.08, -9.2, -0.9, 0x3f6e42],

    // Transformable Wall Frames mounted on the marsh border
    ['wall_frame', -10.5, 1.5, -19.92, 0, 0x4f3522],
    ['wall_frame', 10.5, 1.5, -19.92, 0, 0x2e8b57],
    ['wall_frame', 0, 1.5, 19.92, Math.PI, 0x4f3522],
    ['wall_frame', -19.92, 1.5, 0, Math.PI / 2, 0x2e8b57],
    ['wall_frame', 19.92, 1.5, 0, -Math.PI / 2, 0x4f3522],
  ];
  placements._withY = true;
  placeProps(group, worldProps, placements);

  const propSpawns = [
    new THREE.Vector3(-6.2, 0.1, 6.2),
    new THREE.Vector3(6.2, 0.1, 6.2),
    new THREE.Vector3(-6.2, 0.1, -6.2),
    new THREE.Vector3(6.2, 0.1, -6.2),
    new THREE.Vector3(0, 0.22, -6.0),
  ];

  const hunterSpawn = new THREE.Vector3(0, 0.22, 13.5);

  // Scatter 64 randomized swamp props every single round!
  const swampPool = [
    'lily_pad', 'swamp_frog', 'reed_bundle', 'swamp_lantern',
    'tree_stump', 'mushroom_cluster', 'rock_boulder', 'wooden_barrel',
    'cardboard_box', 'paint_bucket', 'olive_plant', 'camping_tent',
    'straw_basket', 'toolbox', 'brass_lantern', 'toy_football',
  ];
  const swampColors = [0x2e8b57, 0x3b9c4a, 0x567d3c, 0x7a807c, 0x4f3522, 0xc85a32, 0xd83a2e];
  scatterRandomProps(
    group,
    worldProps,
    colliders,
    18.8,
    [...propSpawns, hunterSpawn],
    swampPool,
    swampColors,
    64,
    seed
  );

  scene.add(group);

  return {
    group,
    colliders,
    worldProps,
    propSpawns,
    hunterSpawn,
    bounds: 19.2,
  };
}

function buildElGhabaMap(scene, seed = 1337) {
  const group = new THREE.Group();
  const colliders = [];
  const worldProps = [];

  const addBox = (w, h, d, x, y, z, color, collide = true, roughness = 0.88) => {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      new THREE.MeshStandardMaterial({ color, roughness, metalness: 0.04 })
    );
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
    if (collide) {
      colliders.push({
        minX: x - w / 2,
        maxX: x + w / 2,
        minZ: z - d / 2,
        maxZ: z + d / 2,
        maxY: y + h / 2,
      });
    }
    return mesh;
  };

  // Lush mossy forest floor
  const grass = new THREE.Mesh(
    new THREE.PlaneGeometry(54, 54),
    new THREE.MeshStandardMaterial({
      map: makeCheckerTexture('#4f8444', '#46783d', 14),
      roughness: 0.96,
    })
  );
  grass.rotation.x = -Math.PI / 2;
  grass.receiveShadow = true;
  group.add(grass);

  // Winding sandy dirt cross-paths
  const dirtMat = new THREE.MeshStandardMaterial({ color: 0xb99464, roughness: 0.95 });
  const pathNS = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 42), dirtMat);
  pathNS.rotation.x = -Math.PI / 2;
  pathNS.position.y = 0.02;
  pathNS.receiveShadow = true;
  const pathEW = new THREE.Mesh(new THREE.PlaneGeometry(42, 4.2), dirtMat);
  pathEW.rotation.x = -Math.PI / 2;
  pathEW.position.y = 0.02;
  pathEW.receiveShadow = true;
  group.add(pathNS, pathEW);

  // Low rustic wooden fence & hedges around perimeter
  const fenceH = 2.6;
  addBox(44, fenceH, 1.0, 0, fenceH / 2, -21.5, 0x3a6434);
  addBox(44, fenceH, 1.0, 0, fenceH / 2, 21.5, 0x3a6434);
  addBox(1.0, fenceH, 44, -21.5, fenceH / 2, 0, 0x3a6434);
  addBox(1.0, fenceH, 44, 21.5, fenceH / 2, 0, 0x3a6434);

  // Wooden "EL GHABA" park sign arch (North side)
  addBox(0.4, 3.8, 0.4, -4.6, 1.9, -15.5, 0x6e4729, true);
  addBox(0.4, 3.8, 0.4, 4.6, 1.9, -15.5, 0x6e4729, true);
  const signMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(9.0, 2.2),
    new THREE.MeshStandardMaterial({
      map: makeSignTexture('EL GHABA', '#2d5a2c', '#f7e094', 'FORÊT • PICNIC • CAMPING'),
      roughness: 0.55,
    })
  );
  signMesh.position.set(0, 3.6, -15.2);
  group.add(signMesh);

  // Small Rustic Picnic Shelter / Cabin Pavilion (with climbable table inside)
  addBox(6.8, 0.18, 4.4, -9.8, 3.4, -9.5, 0x7c4e2a, false, 0.85); // roof
  [[-12.8, -11.3], [-6.8, -11.3], [-12.8, -7.7], [-6.8, -7.7]].forEach(([px, pz]) => {
    addBox(0.26, 3.4, 0.26, px, 1.7, pz, 0x5c381d, true);
  });
  // Climbable wooden picnic tables
  const addPicnicTable = (x, z) => {
    addBox(2.6, 0.78, 1.2, x, 0.39, z, 0x8f5c34, true, 0.82);
    addBox(2.6, 0.42, 0.45, x, 0.21, z - 0.95, 0x754927, true, 0.82);
    addBox(2.6, 0.42, 0.45, x, 0.21, z + 0.95, 0x754927, true, 0.82);
  };
  addPicnicTable(-9.8, -9.5);
  addPicnicTable(9.6, 8.2);
  addPicnicTable(-9.8, 9.2);

  // 2 Cozy Campfire Rings with glowing orange embers
  const fireMat = new THREE.MeshStandardMaterial({
    color: 0xffb336,
    emissive: 0xff6a00,
    emissiveIntensity: 1.0,
  });
  [[0, 0], [9.5, -8.5]].forEach(([fx, fz]) => {
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const st = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.24, 0),
        new THREE.MeshStandardMaterial({ color: 0x7a807c, roughness: 0.9 })
      );
      st.position.set(fx + Math.cos(a) * 0.95, 0.16, fz + Math.sin(a) * 0.95);
      group.add(st);
    }
    const flame = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.9, 6), fireMat);
    flame.position.set(fx, 0.48, fz);
    group.add(flame);
    colliders.push({ minX: fx - 0.85, maxX: fx + 0.85, minZ: fz - 0.85, maxZ: fz + 0.85, maxY: 0.55 });
  });

  // Tall layered Pine & Olive Trees framing the forest!
  const addPineTree = (x, z, scale = 1) => {
    const tg = new THREE.Group();
    tg.position.set(x, 0, z);
    tg.scale.setScalar(scale);
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.34, 2.8, 8),
      new THREE.MeshStandardMaterial({ color: 0x6b4528, roughness: 0.92 })
    );
    trunk.position.y = 1.4;
    trunk.castShadow = true;
    tg.add(trunk);

    [
      [2.9, 1.85, 2.4, 0x2d6230],
      [4.2, 1.45, 2.1, 0x357038],
      [5.3, 1.0, 1.7, 0x3f8242],
    ].forEach(([cy, r, h, col]) => {
      const cone = new THREE.Mesh(
        new THREE.ConeGeometry(r, h, 8),
        new THREE.MeshStandardMaterial({ color: col, roughness: 0.86 })
      );
      cone.position.y = cy;
      cone.castShadow = true;
      tg.add(cone);
    });
    group.add(tg);
    colliders.push({
      minX: x - 0.38 * scale,
      maxX: x + 0.38 * scale,
      minZ: z - 0.38 * scale,
      maxZ: z + 0.38 * scale,
      maxY: 5.8 * scale,
    });
  };

  [
    [-16.5, -16.5, 1.2], [-17.2, -5.2, 1.05], [-16.8, 6.5, 1.15], [-16.0, 16.0, 1.25],
    [16.5, -16.2, 1.15], [17.0, -4.8, 1.1], [16.6, 5.8, 1.0], [16.2, 16.2, 1.2],
    [-4.8, -10.8, 0.95], [4.8, -10.5, 1.05], [-5.2, 13.8, 1.1], [5.4, 13.5, 1.0],
    [-11.8, 1.8, 0.95], [12.0, -1.6, 1.05], [3.8, -4.2, 0.9], [-4.2, 4.6, 0.92],
  ].forEach(([tx, tz, sc]) => addPineTree(tx, tz, sc));

  // Curated camp props + Wall Frames on the perimeter hedges
  const placements = [
    ['camping_tent', 12.2, 0, -12.6, -0.7, 0x239c80],
    ['camping_tent', 13.4, 0, -6.2, -1.4, 0xc85a32],
    ['camping_tent', -13.2, 0, 12.4, 0.8, 0x1e56a8],
    ['tree_stump', -1.8, 0, 0.8, 0.2],
    ['tree_stump', 1.8, 0, -0.8, 0.4],
    ['tree_stump', 7.6, 0, -8.2, 0.1],
    ['mushroom_cluster', -3.6, 0, -2.4, 0.3, 0xd83a2e],
    ['mushroom_cluster', 3.4, 0, 2.8, 1.1, 0xe07b26],
    ['rock_boulder', -6.8, 0, 2.4, 0.5, 0x7a807c],
    ['rock_boulder', 6.8, 0, -2.8, 1.2, 0x6f7570],
    ['mint_tea_table', -9.8, 0.78, -9.5, 0, 0xd8a846],
    ['brass_lantern', 9.6, 0.78, 8.2, 0],
    ['orange_crate', -10.4, 0, -6.8, 0.2],
    ['wooden_barrel', 8.2, 0, 5.4, 0],

    // Transformable Wall Frames mounted on the forest border hedges
    ['wall_frame', -10.5, 1.5, -20.92, 0, 0x6e4729],
    ['wall_frame', 10.5, 1.5, -20.92, 0, 0x2d5a2c],
    ['wall_frame', 0, 1.5, 20.92, Math.PI, 0x7c4824],
    ['wall_frame', -20.92, 1.5, 0, Math.PI / 2, 0x2d5a2c],
    ['wall_frame', 20.92, 1.5, 0, -Math.PI / 2, 0x6e4729],
  ];
  placements._withY = true;
  placeProps(group, worldProps, placements);

  const propSpawns = [
    new THREE.Vector3(-6.2, 0, 6.2),
    new THREE.Vector3(6.2, 0, 6.2),
    new THREE.Vector3(-6.2, 0, -5.8),
    new THREE.Vector3(6.2, 0, -5.8),
    new THREE.Vector3(0, 0, -6.5),
  ];

  const hunterSpawn = new THREE.Vector3(0, 0, 14.5);

  // Scatter 68 randomized forest & picnic props every single round!
  const ghabaPool = [
    'tree_stump', 'mushroom_cluster', 'camping_tent', 'rock_boulder',
    'wooden_barrel', 'orange_crate', 'straw_basket', 'brass_lantern',
    'cafe_stool', 'floor_cushion', 'terracotta_pot', 'olive_plant',
    'toy_football', 'toolbox', 'paint_bucket', 'cardboard_box',
    'water_pack', 'umbrella_stand', 'gas_cylinder', 'soda_crate',
  ];
  const ghabaColors = [0x239c80, 0xc85a32, 0x1e56a8, 0xd83a2e, 0xe0a526, 0x6e4729, 0x7a807c];
  scatterRandomProps(
    group,
    worldProps,
    colliders,
    19.8,
    [...propSpawns, hunterSpawn],
    ghabaPool,
    ghabaColors,
    68,
    seed
  );

  scene.add(group);

  return {
    group,
    colliders,
    worldProps,
    propSpawns,
    hunterSpawn,
    bounds: 20.2,
  };
}

function buildEl7afafMap(scene, seed = 1337) {
  const group = new THREE.Group();
  const colliders = [];
  const worldProps = [];

  const addBox = (w, h, d, x, y, z, color, collide = true, roughness = 0.62) => {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      new THREE.MeshStandardMaterial({ color, roughness, metalness: 0.08 })
    );
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
    if (collide) {
      colliders.push({
        minX: x - w / 2,
        maxX: x + w / 2,
        minZ: z - d / 2,
        maxZ: z + d / 2,
        maxY: y + h / 2,
      });
    }
    return mesh;
  };

  // Classic crisp white & slate-blue barber shop checkered tile floor (18x18)
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(18, 18),
    new THREE.MeshStandardMaterial({
      map: makeCheckerTexture('#f5f3ef', '#cad6e6', 10),
      roughness: 0.48,
    })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  group.add(floor);

  // Clean cream walls with royal-blue barber wainscoting
  const wallH = 5.4;
  const navy = 0x1e4b8f;
  addBox(18, wallH, 0.85, 0, wallH / 2, -8.8, 0xf7f3ea);
  addBox(18, wallH, 0.85, 0, wallH / 2, 8.8, 0xf0eadf);
  addBox(0.85, wallH, 18, -8.8, wallH / 2, 0, 0xf4efe4);
  addBox(0.85, wallH, 18, 8.8, wallH / 2, 0, 0xf4efe4);

  addBox(16.8, 1.5, 0.14, 0, 0.75, -8.3, navy, false, 0.5);
  addBox(0.14, 1.5, 16.8, -8.3, 0.75, 0, navy, false, 0.5);
  addBox(0.14, 1.5, 16.8, 8.3, 0.75, 0, navy, false, 0.5);
  addBox(16.8, 1.25, 0.14, 0, 0.625, 8.3, navy, false, 0.5);

  // Glowing "EL 7AFAF" classic barber sign on the back wall
  const signMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(9.6, 2.3),
    new THREE.MeshStandardMaterial({
      map: makeSignTexture('EL 7AFAF', '#183f7a', '#fbf5e8', 'COUPE • BARBE • DÉGRADÉ'),
      emissive: 0x0f274d,
      emissiveIntensity: 0.65,
      roughness: 0.35,
    })
  );
  signMesh.position.set(0, 4.05, -8.28);
  group.add(signMesh);

  // 3 Barber Mirror Stations along West wall (climbable shelf counters!)
  const mirrorMat = new THREE.MeshStandardMaterial({
    color: 0xdff2fa,
    emissive: 0x8ad4eb,
    emissiveIntensity: 0.32,
    roughness: 0.1,
    metalness: 0.85,
  });
  [-4.6, 0, 4.6].forEach((mz) => {
    // Wall mirror with silver frame
    addBox(0.14, 2.1, 2.3, -8.25, 2.15, mz, 0xcad1d8, false, 0.3);
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(2.05, 1.85), mirrorMat);
    glass.position.set(-8.16, 2.15, mz);
    glass.rotation.y = Math.PI / 2;
    group.add(glass);

    // Shelf counter under mirror
    addBox(0.95, 0.88, 2.5, -7.8, 0.44, mz, 0x3b424c, true, 0.45);
    addBox(1.05, 0.08, 2.6, -7.8, 0.9, mz, 0xfaf6ee, false, 0.3);
  });

  // Back Reception / Cash Counter (climbable!)
  addBox(6.8, 0.96, 1.35, 0, 0.48, -6.2, 0x1e4b8f, true, 0.55);
  addBox(7.0, 0.08, 1.5, 0, 1.0, -6.2, 0xfaf6ee, false, 0.32);

  // Waiting Bench along East wall (climbable!)
  addBox(1.25, 0.56, 6.2, 7.2, 0.28, -0.5, 0xb83227, true, 0.78);
  addBox(0.28, 1.0, 6.2, 7.82, 0.5, -0.5, 0x8f241b, false, 0.78);

  // Bright warm ceiling light bars
  const lightMat = new THREE.MeshStandardMaterial({
    color: 0xfff8e2,
    emissive: 0xffe4a0,
    emissiveIntensity: 0.9,
  });
  [-4.2, 0, 4.2].forEach((lz) => {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.14, 0.3), lightMat);
    strip.position.set(0, 5.0, lz);
    group.add(strip);
  });

  // Curated Barber Shop props + Wall Frames (all transformable!)
  const placements = [
    // 3 Barber chairs facing the mirrors
    ['barber_chair', -5.4, 0, -4.6, -Math.PI / 2, 0xb83227],
    ['barber_chair', -5.4, 0, 0, -Math.PI / 2, 0x1e4b8f],
    ['barber_chair', -5.4, 0, 4.6, -Math.PI / 2, 0xb83227],

    // Hair dryers & spray bottles on mirror counters
    ['hair_dryer', -7.7, 0.94, -5.0, 0.2, 0x22262e],
    ['spray_bottle', -7.7, 0.94, -4.2, 0, 0x38bdf8],
    ['hair_dryer', -7.7, 0.94, -0.4, -0.2, 0xc83e26],
    ['spray_bottle', -7.7, 0.94, 0.4, 0.1, 0x239c80],
    ['hair_dryer', -7.7, 0.94, 4.2, 0.3, 0x22262e],
    ['spray_bottle', -7.7, 0.94, 5.0, 0, 0x38bdf8],

    // Classic Barber Poles flanking the entrance & back
    ['barber_pole', -6.8, 0, 7.2, 0],
    ['barber_pole', 6.8, 0, 7.2, 0],
    ['barber_pole', 5.8, 0, -7.2, 0],

    // Reception desk & waiting magazines
    ['coffee_machine', -1.8, 1.04, -6.2, 0, 0x2c3036],
    ['spray_bottle', 1.8, 1.04, -6.2, 0, 0x38bdf8],
    ['newspaper_stack', 5.2, 0, -2.0, 0.2],
    ['magazine_rack', 6.8, 0, 4.2, -Math.PI / 2, 0x1e4b8f],
    ['olive_plant', -4.2, 0, -7.2, 0.3],
    ['olive_plant', 4.2, 0, -7.2, 0.8],
    ['trash_bin', -5.4, 0, -2.3, 0, 0x3b424c],

    // Transformable Wall Frames (haircut posters!)
    ['wall_frame', 8.22, 1.9, -4.8, -Math.PI / 2, 0x1e4b8f],
    ['wall_frame', 8.22, 1.9, 4.6, -Math.PI / 2, 0xb83227],
    ['wall_frame', -6.2, 1.9, -8.22, 0, 0xd4a438],
    ['wall_frame', 6.2, 1.9, -8.22, 0, 0x1e4b8f],
    ['wall_frame', 0, 1.9, 8.22, Math.PI, 0xb83227],
    ['wall_frame', -4.2, 1.9, 8.22, Math.PI, 0x1e4b8f],
    ['wall_frame', 4.2, 1.9, 8.22, Math.PI, 0x7c4824],
  ];
  placements._withY = true;
  placeProps(group, worldProps, placements);

  const propSpawns = [
    new THREE.Vector3(-2.0, 0, 2.5),
    new THREE.Vector3(2.8, 0, 2.5),
    new THREE.Vector3(-2.0, 0, -2.5),
    new THREE.Vector3(2.8, 0, -2.5),
    new THREE.Vector3(0.5, 0, 0),
  ];

  const hunterSpawn = new THREE.Vector3(0, 0, 6.6);

  // Scatter 44 randomized Barber Shop props every single round!
  const hafafPool = [
    'barber_chair', 'barber_pole', 'hair_dryer', 'spray_bottle',
    'cafe_stool', 'bar_stool', 'newspaper_stack', 'magazine_rack',
    'trash_bin', 'wet_floor_sign', 'cardboard_box', 'desk_fan',
    'coffee_machine', 'olive_plant', 'terracotta_pot', 'paint_bucket',
  ];
  const hafafColors = [0xb83227, 0x1e4b8f, 0x38bdf8, 0x22262e, 0xd4a438, 0x239c80];
  scatterRandomProps(
    group,
    worldProps,
    colliders,
    7.6,
    [...propSpawns, hunterSpawn],
    hafafPool,
    hafafColors,
    44,
    seed
  );

  scene.add(group);

  return {
    group,
    colliders,
    worldProps,
    propSpawns,
    hunterSpawn,
    bounds: 7.8,
  };
}

function buildSalonDeJeuxMap(scene, seed = 1337) {
  const group = new THREE.Group();
  const colliders = [];
  const worldProps = [];

  const addBox = (w, h, d, x, y, z, color, collide = true, roughness = 0.58) => {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      new THREE.MeshStandardMaterial({ color, roughness, metalness: 0.12 })
    );
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
    if (collide) {
      colliders.push({
        minX: x - w / 2,
        maxX: x + w / 2,
        minZ: z - d / 2,
        maxZ: z + d / 2,
        maxY: y + h / 2,
      });
    }
    return mesh;
  };

  // Sleek purple/charcoal lounge floor
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 24),
    new THREE.MeshStandardMaterial({
      map: makeCheckerTexture('#282038', '#1f182c', 11),
      roughness: 0.45,
      metalness: 0.12,
    })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  group.add(floor);

  // Outer deep-violet lounge walls
  const wallH = 5.6;
  addBox(24, wallH, 0.9, 0, wallH / 2, -11.6, 0x221b33);
  addBox(24, wallH, 0.9, 0, wallH / 2, 11.6, 0x1d172b);
  addBox(0.9, wallH, 24, -11.6, wallH / 2, 0, 0x201930);
  addBox(0.9, wallH, 24, 11.6, wallH / 2, 0, 0x201930);

  // Amber & purple LED wall accent strips
  const amberMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xd97706, emissiveIntensity: 0.95 });
  const violetMat = new THREE.MeshStandardMaterial({ color: 0xa855f7, emissive: 0x7e22ce, emissiveIntensity: 0.95 });
  [
    [22.4, 0.14, 0.14, 0, 3.0, -11.1, amberMat],
    [22.4, 0.14, 0.14, 0, 0.25, -11.1, violetMat],
    [0.14, 0.14, 22.4, -11.1, 3.0, 0, violetMat],
    [0.14, 0.14, 22.4, 11.1, 3.0, 0, amberMat],
    [22.4, 0.14, 0.14, 0, 3.0, 11.1, violetMat],
  ].forEach(([w, h, d, x, y, z, m]) => {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
    strip.position.set(x, y, z);
    group.add(strip);
  });

  // Glowing "SALON DE JEUX" sign on north back wall
  const signMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(10.2, 2.6),
    new THREE.MeshStandardMaterial({
      map: makeSignTexture('SALON DE JEUX', '#1e1330', '#fbbf24', 'PS5 • FIFA • ARCADE • BABY-FOOT'),
      emissive: 0x3b1e54,
      emissiveIntensity: 0.85,
      roughness: 0.28,
    })
  );
  signMesh.position.set(0, 4.15, -11.1);
  group.add(signMesh);

  // Back snack & controller rental counter
  addBox(8.2, 0.98, 1.5, 0, 0.49, -8.4, 0x33274a, true, 0.5);
  addBox(8.4, 0.08, 1.65, 0, 1.02, -8.4, 0xfbbf24, false, 0.3);

  // 4 Big TV / PS5 Gaming Booths along West wall (sofas are climbable!)
  const tvGlow = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0ea5e9,
    emissiveIntensity: 0.85,
  });
  const sofaColors = [0xd92670, 0x2563eb, 0x7c3aed, 0x0d9488];
  [-6.0, -1.6, 2.8, 7.2].forEach((tz, i) => {
    // Wall-mounted flat screen TV
    addBox(0.18, 1.85, 3.1, -10.95, 2.2, tz, 0x16181f, false, 0.3);
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(2.85, 1.62), tvGlow);
    scr.position.set(-10.84, 2.2, tz);
    scr.rotation.y = Math.PI / 2;
    group.add(scr);

    // Cozy climbable gaming sofa facing the TV
    addBox(1.25, 0.58, 2.8, -6.9, 0.29, tz, sofaColors[i], true, 0.82);
    addBox(0.32, 1.02, 2.8, -6.32, 0.51, tz, sofaColors[i], false, 0.82);

    // Low console table between sofa & TV
    addBox(0.95, 0.44, 1.9, -9.2, 0.22, tz, 0x2b243b, true, 0.55);
  });

  // Center Baby-Foot / Foosball Table (climbable!)
  addBox(1.85, 0.84, 3.2, 1.6, 0.42, 0.8, 0x6b4426, true, 0.58);
  addBox(1.55, 0.12, 2.9, 1.6, 0.88, 0.8, 0x1b8a5a, false, 0.78);

  // Chilled drink fridge on north-east corner
  addBox(2.2, 3.1, 1.3, 9.4, 1.55, -10.2, 0x262338, true, 0.35);
  addBox(1.75, 2.35, 0.12, 9.4, 1.6, -9.5, 0xf472b6, false, 0.15);

  // Overhead neon bars
  [-4.5, 0.8, 6.2].forEach((lz, i) => {
    const strip = new THREE.Mesh(
      new THREE.BoxGeometry(8.2, 0.14, 0.26),
      i % 2 === 0 ? amberMat : violetMat
    );
    strip.position.set(1.2, 5.2, lz);
    group.add(strip);
  });

  // Curated arcade cabinets, controllers, beanbags & Wall Frames
  const placements = [
    ['arcade_cabinet', 9.8, 0, -4.4, -Math.PI / 2, 0x6d28d9],
    ['arcade_cabinet', 9.8, 0, -2.6, -Math.PI / 2, 0xdb2777],
    ['arcade_cabinet', 9.8, 0, -0.8, -Math.PI / 2, 0x1d4ed8],
    ['arcade_cabinet', 9.8, 0, 1.0, -Math.PI / 2, 0x0d9488],
    ['gamepad', -9.2, 0.44, -6.0, 0.2, 0xf4f5f7],
    ['gamepad', -9.2, 0.44, -1.6, -0.3, 0x1f2937],
    ['gamepad', -9.2, 0.44, 2.8, 0.1, 0xef4444],
    ['gamepad', -9.2, 0.44, 7.2, -0.2, 0x3b82f6],
    ['headset_stand', -2.4, 1.06, -8.4, 0, 0x22d3ee],
    ['headset_stand', 2.4, 1.06, -8.4, 0, 0xf472b6],
    ['energy_can', 0.4, 1.06, -8.4, 0, 0xfbbf24],
    ['energy_can', 0.9, 1.06, -8.4, 0, 0xa855f7],
    ['beanbag_chair', 4.6, 0, 5.2, 0.4, 0xdb2777],
    ['beanbag_chair', 6.4, 0, 5.6, -0.3, 0x6d28d9],
    ['beanbag_chair', 5.2, 0, -4.8, 0.2, 0x0d9488],
    ['toy_football', 1.6, 0.94, 0.8, 0],
    ['soda_crate', -8.8, 0, -9.8, 0.1, 0x1e56a8],

    // Transformable Wall Frames (posters!) on East/North/South walls
    ['wall_frame', 11.06, 1.9, 5.6, -Math.PI / 2, 0xfbbf24],
    ['wall_frame', 11.06, 1.9, -7.2, -Math.PI / 2, 0xa855f7],
    ['wall_frame', -7.2, 1.9, -11.06, 0, 0xfbbf24],
    ['wall_frame', 6.2, 1.9, -11.06, 0, 0xdb2777],
    ['wall_frame', 0, 1.9, 11.06, Math.PI, 0xa855f7],
    ['wall_frame', -5.4, 1.9, 11.06, Math.PI, 0xfbbf24],
    ['wall_frame', 5.4, 1.9, 11.06, Math.PI, 0x22d3ee],
  ];
  placements._withY = true;
  placeProps(group, worldProps, placements);

  const propSpawns = [
    new THREE.Vector3(-2.6, 0, 0.8),
    new THREE.Vector3(5.2, 0, 0.8),
    new THREE.Vector3(-2.2, 0, -5.2),
    new THREE.Vector3(4.8, 0, -2.5),
    new THREE.Vector3(-2.6, 0, 5.4),
  ];

  const hunterSpawn = new THREE.Vector3(0, 0, 9.2);

  // Scatter 54 randomized Salon de Jeux props every single round!
  const jeuxPool = [
    'gamepad', 'arcade_cabinet', 'beanbag_chair', 'headset_stand',
    'energy_can', 'gaming_chair', 'pc_tower', 'gaming_monitor',
    'soda_crate', 'cardboard_box', 'toy_football', 'bar_stool',
    'floor_cushion', 'trash_bin', 'wet_floor_sign', 'desk_fan',
  ];
  const jeuxColors = [0xfbbf24, 0xa855f7, 0xdb2777, 0x22d3ee, 0x0d9488, 0x2563eb];
  scatterRandomProps(
    group,
    worldProps,
    colliders,
    10.4,
    [...propSpawns, hunterSpawn],
    jeuxPool,
    jeuxColors,
    54,
    seed
  );

  scene.add(group);

  return {
    group,
    colliders,
    worldProps,
    propSpawns,
    hunterSpawn,
    bounds: 10.6,
  };
}

function buildBillardHallMap(scene, seed = 1337) {
  const group = new THREE.Group();
  const colliders = [];
  const worldProps = [];

  const addBox = (w, h, d, x, y, z, color, collide = true, roughness = 0.65) => {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      new THREE.MeshStandardMaterial({ color, roughness, metalness: 0.08 })
    );
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
    if (collide) {
      colliders.push({
        minX: x - w / 2,
        maxX: x + w / 2,
        minZ: z - d / 2,
        maxZ: z + d / 2,
        maxY: y + h / 2,
      });
    }
    return mesh;
  };

  // Warm dark-wood checkered billiard hall floor
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(26, 26),
    new THREE.MeshStandardMaterial({
      map: makeCheckerTexture('#4a3426', '#38261c', 12),
      roughness: 0.55,
    })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  group.add(floor);

  // Deep cream/tan upper walls with dark walnut & emerald wainscoting
  const wallH = 5.8;
  addBox(26, wallH, 0.9, 0, wallH / 2, -12.6, 0x2c231e);
  addBox(26, wallH, 0.9, 0, wallH / 2, 12.6, 0x28201b);
  addBox(0.9, wallH, 26, -12.6, wallH / 2, 0, 0x2c231e);
  addBox(0.9, wallH, 26, 12.6, wallH / 2, 0, 0x2c231e);

  const feltGreen = 0x1a6b48;
  addBox(24.6, 1.5, 0.14, 0, 0.75, -12.08, feltGreen, false, 0.65);
  addBox(0.14, 1.5, 24.6, -12.08, 0.75, 0, feltGreen, false, 0.65);
  addBox(0.14, 1.5, 24.6, 12.08, 0.75, 0, feltGreen, false, 0.65);
  addBox(24.6, 1.35, 0.14, 0, 0.675, 12.08, feltGreen, false, 0.65);

  // Glowing "SALA TA3 BILLARD" neon-gold sign
  const signMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(11.0, 2.6),
    new THREE.MeshStandardMaterial({
      map: makeSignTexture('SALA TA3 BILLARD', '#123a29', '#f7c948', 'POOL • SNOOKER • THÉ • CAFÉ'),
      emissive: 0x0c2e20,
      emissiveIntensity: 0.7,
      roughness: 0.35,
    })
  );
  signMesh.position.set(0, 4.2, -12.05);
  group.add(signMesh);

  // Back Bar / Counter with wood top
  addBox(9.2, 0.98, 1.5, 0, 0.49, -9.2, 0x4f3320, true, 0.62);
  addBox(9.4, 0.08, 1.65, 0, 1.02, -9.2, 0xd8b47c, false, 0.42);

  // Chilled drink fridge on east back corner
  addBox(2.2, 3.1, 1.3, 9.8, 1.55, -10.8, 0x2a2f35, true, 0.35);
  addBox(1.75, 2.35, 0.12, 9.8, 1.6, -10.1, 0x7fd4e6, false, 0.18);

  // 4 Classic Green-Felt Pool Tables (climbable!) with overhead green lamp shades
  const shadeMat = new THREE.MeshStandardMaterial({
    color: 0x1e7a52,
    emissive: 0x0f3d29,
    emissiveIntensity: 0.45,
    roughness: 0.35,
  });
  const bulbMat = new THREE.MeshStandardMaterial({
    color: 0xfff0b8,
    emissive: 0xffb83d,
    emissiveIntensity: 0.95,
  });
  const cordMat = new THREE.LineBasicMaterial({ color: 0x1b1714 });

  const addPoolTable = (x, z) => {
    // Wood base legs
    addBox(2.9, 0.72, 4.8, x, 0.36, z, 0x5c3a22, true, 0.62);
    // Green felt playing surface
    addBox(2.6, 0.14, 4.5, x, 0.79, z, 0x1b8a5a, false, 0.85);
    // Raised wood rails
    addBox(3.05, 0.18, 0.24, x, 0.84, z - 2.32, 0x6b4426, false, 0.55);
    addBox(3.05, 0.18, 0.24, x, 0.84, z + 2.32, 0x6b4426, false, 0.55);
    addBox(0.24, 0.18, 4.8, x - 1.44, 0.84, z, 0x6b4426, false, 0.55);
    addBox(0.24, 0.18, 4.8, x + 1.44, 0.84, z, 0x6b4426, false, 0.55);

    // Classic overhead hanging pool-table lamp
    const line = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(x, 5.8, z),
        new THREE.Vector3(x, 3.6, z),
      ]),
      cordMat
    );
    group.add(line);
    const shade = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.26, 2.9), shadeMat);
    shade.position.set(x, 3.55, z);
    const glow = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.08, 2.6), bulbMat);
    glow.position.set(x, 3.4, z);
    group.add(shade, glow);
  };

  addPoolTable(-5.4, -2.5);
  addPoolTable(5.4, -2.5);
  addPoolTable(-5.4, 4.2);
  addPoolTable(5.4, 4.2);

  // Curated props + Wall Frames (all transformable!)
  const placements = [
    ['ball_triangle', -5.4, 0.86, -2.5, 0.1],
    ['ball_triangle', 5.4, 0.86, -2.5, -0.2],
    ['ball_triangle', -5.4, 0.86, 4.2, 0.3],
    ['ball_triangle', 5.4, 0.86, 4.2, 0.0],
    ['chalk_cube', -4.2, 0.86, -1.0, 0.2, 0x1e6bd6],
    ['chalk_cube', 4.2, 0.86, -1.0, -0.3, 0x1e6bd6],
    ['chalk_cube', -6.4, 0.86, 2.6, 0.4, 0x239c80],
    ['pool_cue', -10.4, 0, -5.0, 0.1],
    ['pool_cue', -10.4, 0, -4.4, -0.15, 0x8e5d34],
    ['pool_cue', 10.4, 0, -5.0, 0.2],
    ['pool_cue', 10.4, 0, 2.8, -0.1],
    ['bar_stool', -2.8, 0, -7.2, 0, 0xb83227],
    ['bar_stool', -1.0, 0, -7.2, 0, 0x1a6b48],
    ['bar_stool', 1.0, 0, -7.2, 0, 0xb83227],
    ['bar_stool', 2.8, 0, -7.2, 0, 0x1a6b48],
    ['mint_tea_table', -9.8, 0, 8.8, 0.2, 0xd8a846],
    ['mint_tea_table', 9.8, 0, 8.8, -0.2, 0xc89a3e],
    ['coffee_machine', -2.6, 1.06, -9.2, 0, 0x2c3036],
    ['energy_can', 1.8, 1.06, -9.2, 0, 0x22d3ee],
    ['energy_can', 2.3, 1.06, -9.2, 0, 0xf472b6],

    // Transformable Wall Frames on all 4 walls!
    ['wall_frame', -12.02, 1.9, -4.0, Math.PI / 2, 0xd4a438],
    ['wall_frame', -12.02, 1.9, 4.5, Math.PI / 2, 0x1a6b48],
    ['wall_frame', 12.02, 1.9, -4.0, -Math.PI / 2, 0x7c4824],
    ['wall_frame', 12.02, 1.9, 4.5, -Math.PI / 2, 0xc83e26],
    ['wall_frame', -8.0, 1.9, -12.02, 0, 0x1a6b48],
    ['wall_frame', 0, 1.9, 12.02, Math.PI, 0xd4a438],
    ['wall_frame', -5.4, 1.9, 12.02, Math.PI, 0x7c4824],
    ['wall_frame', 5.4, 1.9, 12.02, Math.PI, 0x1a6b48],
  ];
  placements._withY = true;
  placeProps(group, worldProps, placements);

  const propSpawns = [
    new THREE.Vector3(0, 0, -2.5),
    new THREE.Vector3(0, 0, 4.2),
    new THREE.Vector3(-9.8, 0, 0.8),
    new THREE.Vector3(9.8, 0, 0.8),
    new THREE.Vector3(0, 0, 1.0),
  ];

  const hunterSpawn = new THREE.Vector3(0, 0, 9.6);

  // Scatter 54 randomized Billiard Hall props every single round!
  const billardPool = [
    'pool_cue', 'chalk_cube', 'ball_triangle', 'bar_stool',
    'cafe_stool', 'cafe_chair', 'energy_can', 'soda_crate',
    'trash_bin', 'fire_extinguisher', 'brass_lantern', 'mint_tea_table',
    'cardboard_box', 'desk_fan', 'toy_football', 'wet_floor_sign',
    'coffee_machine', 'paint_bucket',
  ];
  const billardColors = [0x1a6b48, 0xb83227, 0x7c4824, 0xd4a438, 0x1e6bd6, 0x2c3036];
  scatterRandomProps(
    group,
    worldProps,
    colliders,
    11.2,
    [...propSpawns, hunterSpawn],
    billardPool,
    billardColors,
    54,
    seed
  );

  scene.add(group);

  return {
    group,
    colliders,
    worldProps,
    propSpawns,
    hunterSpawn,
    bounds: 11.5,
  };
}

function buildCyberCafeMap(scene, seed = 1337) {
  const group = new THREE.Group();
  const colliders = [];
  const worldProps = [];

  const addBox = (w, h, d, x, y, z, color, collide = true, roughness = 0.58) => {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      new THREE.MeshStandardMaterial({ color, roughness, metalness: 0.14 })
    );
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
    if (collide) {
      colliders.push({
        minX: x - w / 2,
        maxX: x + w / 2,
        minZ: z - d / 2,
        maxZ: z + d / 2,
        maxY: y + h / 2,
      });
    }
    return mesh;
  };

  // Dark sleek gaming room checkered tile floor
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 24),
    new THREE.MeshStandardMaterial({
      map: makeCheckerTexture('#252936', '#1c1f29', 10),
      roughness: 0.42,
      metalness: 0.12,
    })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  group.add(floor);

  // Outer charcoal/indigo walls
  const wallH = 5.6;
  addBox(24, wallH, 0.9, 0, wallH / 2, -11.6, 0x1d2130);
  addBox(24, wallH, 0.9, 0, wallH / 2, 11.6, 0x1a1d2a);
  addBox(0.9, wallH, 24, -11.6, wallH / 2, 0, 0x1e2232);
  addBox(0.9, wallH, 24, 11.6, wallH / 2, 0, 0x1e2232);

  // Glowing cyan & magenta LED wall accent strips
  const cyanMat = new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x06b6d4, emissiveIntensity: 1.0 });
  const pinkMat = new THREE.MeshStandardMaterial({ color: 0xf472b6, emissive: 0xdb2777, emissiveIntensity: 0.95 });
  [
    [22.4, 0.14, 0.14, 0, 2.9, -11.1, cyanMat],
    [22.4, 0.14, 0.14, 0, 0.25, -11.1, pinkMat],
    [0.14, 0.14, 22.4, -11.1, 2.9, 0, pinkMat],
    [0.14, 0.14, 22.4, 11.1, 2.9, 0, cyanMat],
    [22.4, 0.14, 0.14, 0, 2.9, 11.1, cyanMat],
  ].forEach(([w, h, d, x, y, z, m]) => {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
    strip.position.set(x, y, z);
    group.add(strip);
  });

  // Glowing "CYBER CAFÉ" neon sign on north back wall
  const signMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(9.8, 2.6),
    new THREE.MeshStandardMaterial({
      map: makeSignTexture('CYBER CAFÉ', '#131624', '#22d3ee', 'GAMING • PC • PS5 • SNACKS'),
      emissive: 0x0b3a4a,
      emissiveIntensity: 0.85,
      roughness: 0.25,
    })
  );
  signMesh.position.set(0, 4.15, -11.1);
  group.add(signMesh);

  // Admin / Cashier desk near back
  addBox(7.2, 0.96, 1.5, 0, 0.48, -8.2, 0x2c3242, true, 0.45);
  addBox(7.4, 0.08, 1.65, 0, 0.99, -8.2, 0x22d3ee, false, 0.25);

  // 2 Rows of climbable Gaming PC Desks!
  const deskPositions = [
    [-6.2, -2.2],
    [6.2, -2.2],
    [-6.2, 3.2],
    [6.2, 3.2],
  ];
  deskPositions.forEach(([dx, dz]) => {
    addBox(6.8, 0.78, 1.4, dx, 0.39, dz, 0x282d3d, true, 0.48);
  });

  // Chilled RGB Energy-Drink Fridge
  addBox(2.2, 3.1, 1.3, 9.4, 1.55, -10.2, 0x262b38, true, 0.3);
  addBox(1.75, 2.35, 0.12, 9.4, 1.6, -9.5, 0x38bdf8, false, 0.15);

  // Overhead neon tube lights
  [-5.5, 0, 5.5].forEach((lz, i) => {
    const strip = new THREE.Mesh(
      new THREE.BoxGeometry(8.5, 0.14, 0.26),
      i % 2 === 0 ? cyanMat : pinkMat
    );
    strip.position.set(0, 5.2, lz);
    group.add(strip);
  });

  // Curated Cyber Café setups + Wall Frames (posters!)
  const placements = [
    // Monitors & PC towers on the 4 gaming desks
    ['gaming_monitor', -8.0, 0.78, -2.2, 0, 0x22d3ee],
    ['gaming_monitor', -6.2, 0.78, -2.2, 0, 0xf472b6],
    ['gaming_monitor', -4.4, 0.78, -2.2, 0, 0x38bdf8],
    ['gaming_monitor', 4.4, 0.78, -2.2, 0, 0xa855f7],
    ['gaming_monitor', 6.2, 0.78, -2.2, 0, 0x22d3ee],
    ['gaming_monitor', 8.0, 0.78, -2.2, 0, 0xf472b6],
    ['gaming_monitor', -8.0, 0.78, 3.2, Math.PI, 0x38bdf8],
    ['gaming_monitor', -6.2, 0.78, 3.2, Math.PI, 0x22d3ee],
    ['gaming_monitor', 6.2, 0.78, 3.2, Math.PI, 0xf472b6],
    ['gaming_monitor', 8.0, 0.78, 3.2, Math.PI, 0xa855f7],
    ['pc_tower', -3.6, 0.78, -2.2, 0, 0x22d3ee],
    ['pc_tower', 3.6, 0.78, -2.2, 0, 0xf472b6],
    ['pc_tower', -4.4, 0.78, 3.2, Math.PI, 0xa855f7],
    ['pc_tower', 4.4, 0.78, 3.2, Math.PI, 0x22d3ee],
    ['gaming_monitor', -1.8, 1.03, -8.2, 0, 0x22d3ee],
    ['energy_can', 1.2, 1.03, -8.2, 0, 0x22d3ee],
    ['energy_can', 1.7, 1.03, -8.2, 0, 0xf472b6],

    // Gaming Chairs around desks
    ['gaming_chair', -8.0, 0, -0.9, Math.PI, 0x22d3ee],
    ['gaming_chair', -6.2, 0, -0.9, Math.PI, 0xf472b6],
    ['gaming_chair', -4.4, 0, -0.9, Math.PI, 0xa855f7],
    ['gaming_chair', 4.4, 0, -0.9, Math.PI, 0x22d3ee],
    ['gaming_chair', 6.2, 0, -0.9, Math.PI, 0xf472b6],
    ['gaming_chair', 8.0, 0, -0.9, Math.PI, 0x38bdf8],
    ['gaming_chair', -8.0, 0, 1.9, 0, 0xf472b6],
    ['gaming_chair', -6.2, 0, 1.9, 0, 0x22d3ee],
    ['gaming_chair', 6.2, 0, 1.9, 0, 0xa855f7],
    ['gaming_chair', 8.0, 0, 1.9, 0, 0x22d3ee],

    // Extra snacks / storage / lounge
    ['soda_crate', -9.8, 0, -9.2, 0.1, 0x1e56a8],
    ['cardboard_box', -8.5, 0, -9.2, -0.15, 0x4b5563],
    ['desk_fan', -9.8, 0, 0.5, 0.3, 0x22d3ee],
    ['wet_floor_sign', 0, 0, 5.2, 0.25],

    // Transformable Wall Frames (posters!) on all 4 walls
    ['wall_frame', -11.06, 1.9, -6.2, Math.PI / 2, 0x22d3ee],
    ['wall_frame', -11.06, 1.9, 6.2, Math.PI / 2, 0xf472b6],
    ['wall_frame', 11.06, 1.9, -4.5, -Math.PI / 2, 0xa855f7],
    ['wall_frame', 11.06, 1.9, 6.2, -Math.PI / 2, 0x22d3ee],
    ['wall_frame', -7.2, 1.9, -11.06, 0, 0xf472b6],
    ['wall_frame', 0, 1.9, 11.06, Math.PI, 0x22d3ee],
    ['wall_frame', -5.4, 1.9, 11.06, Math.PI, 0xa855f7],
    ['wall_frame', 5.4, 1.9, 11.06, Math.PI, 0xf472b6],
  ];
  placements._withY = true;
  placeProps(group, worldProps, placements);

  const propSpawns = [
    new THREE.Vector3(-2.0, 0, 1.5),
    new THREE.Vector3(2.0, 0, 1.5),
    new THREE.Vector3(-2.0, 0, -4.8),
    new THREE.Vector3(2.0, 0, -4.8),
    new THREE.Vector3(0, 0, 7.2),
  ];

  const hunterSpawn = new THREE.Vector3(0, 0, 9.2);

  // Scatter 52 randomized Cyber Café props every single round!
  const cyberPool = [
    'gaming_monitor', 'pc_tower', 'gaming_chair', 'energy_can',
    'desk_fan', 'cardboard_box', 'soda_crate', 'water_pack',
    'trash_bin', 'fire_extinguisher', 'toolbox', 'cafe_stool',
    'floor_cushion', 'wet_floor_sign', 'cereal_box', 'toy_football',
  ];
  const cyberColors = [0x22d3ee, 0xf472b6, 0xa855f7, 0x38bdf8, 0x2c3242, 0x1e56a8];
  scatterRandomProps(
    group,
    worldProps,
    colliders,
    10.4,
    [...propSpawns, hunterSpawn],
    cyberPool,
    cyberColors,
    52,
    seed
  );

  scene.add(group);

  return {
    group,
    colliders,
    worldProps,
    propSpawns,
    hunterSpawn,
    bounds: 10.6,
  };
}

function buildBureauTabacMap(scene, seed = 1337) {
  const group = new THREE.Group();
  const colliders = [];
  const worldProps = [];

  const addBox = (w, h, d, x, y, z, color, collide = true, roughness = 0.72) => {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      new THREE.MeshStandardMaterial({ color, roughness, metalness: 0.08 })
    );
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
    if (collide) {
      colliders.push({
        minX: x - w / 2,
        maxX: x + w / 2,
        minZ: z - d / 2,
        maxZ: z + d / 2,
        maxY: y + h / 2,
      });
    }
    return mesh;
  };

  // Cozy compact neighborhood Bureau de Tabac floor (16x16)
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 16),
    new THREE.MeshStandardMaterial({
      map: makeCheckerTexture('#efe3cb', '#c29e74', 8),
      roughness: 0.62,
    })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  group.add(floor);

  // Outer walls with classic emerald-green Bureau de Tabac wainscoting
  const wallH = 5.2;
  const emerald = 0x1f5f4b;
  addBox(16, wallH, 0.8, 0, wallH / 2, -7.8, 0xf4ebd8);
  addBox(16, wallH, 0.8, 0, wallH / 2, 7.8, 0xeadcc2);
  addBox(0.8, wallH, 16, -7.8, wallH / 2, 0, 0xf0e5ce);
  addBox(0.8, wallH, 16, 7.8, wallH / 2, 0, 0xf0e5ce);

  addBox(14.8, 1.5, 0.14, 0, 0.75, -7.32, emerald, false, 0.5);
  addBox(0.14, 1.5, 14.8, -7.32, 0.75, 0, emerald, false, 0.5);
  addBox(0.14, 1.5, 14.8, 7.32, 0.75, 0, emerald, false, 0.5);
  addBox(14.8, 1.25, 0.14, 0, 0.625, 7.32, emerald, false, 0.5);

  // Glowing "TABAC • PRESSE" back sign
  const signMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(8.8, 2.2),
    new THREE.MeshStandardMaterial({
      map: makeSignTexture('TABAC • PRESSE', '#184e3d', '#f7c948', 'JOURNAUX • RECHARGE • CONFISERIE'),
      emissive: 0x0d2e24,
      emissiveIntensity: 0.55,
      roughness: 0.4,
    })
  );
  signMesh.position.set(0, 3.85, -7.3);
  group.add(signMesh);

  // Back shelf wall behind counter (colorful cigarette / candy / card packs)
  addBox(9.2, 2.5, 0.65, 0, 1.25, -6.95, 0x5d3e26, true, 0.72);
  const packColors = [0xd84632, 0x1e56a8, 0xe4a826, 0x239c80, 0xf2e4cc, 0x7c4824];
  for (let r = 0; r < 4; r++) {
    for (let c = -5; c <= 5; c++) {
      const pack = new THREE.Mesh(
        new THREE.BoxGeometry(0.58, 0.38, 0.14),
        new THREE.MeshStandardMaterial({ color: packColors[(r * 3 + c + 20) % packColors.length], roughness: 0.5 })
      );
      pack.position.set(c * 0.76, 0.72 + r * 0.5, -6.58);
      group.add(pack);
    }
  }

  // Main Glass & Wood Serving Counter (climbable!)
  addBox(8.4, 0.98, 1.35, 0, 0.49, -4.1, 0x6b4426, true, 0.62);
  addBox(8.6, 0.1, 1.48, 0, 1.02, -4.1, 0xdcebf0, false, 0.22);

  // Side display counters & newspaper kiosks
  addBox(1.2, 0.94, 4.2, -5.0, 0.47, 0.8, 0x7c4f2c, true, 0.65);
  addBox(1.2, 0.94, 4.2, 5.0, 0.47, 0.8, 0x7c4f2c, true, 0.65);

  // Small center kiosk table
  addBox(2.0, 0.84, 1.6, 0, 0.42, 1.2, 0x1f5f4b, true, 0.55);
  addBox(2.2, 0.08, 1.8, 0, 0.86, 1.2, 0xd8b47c, false, 0.45);

  // Chilled drink fridge on east back corner
  addBox(1.8, 2.9, 1.2, 6.0, 1.45, -6.5, 0xdde5ed, true, 0.35);
  addBox(1.4, 2.15, 0.12, 6.0, 1.5, -5.86, 0x7fd4e6, false, 0.18);

  // Warm overhead pendant bulbs
  const bulbGeo = new THREE.SphereGeometry(0.18, 10, 10);
  const bulbMat = new THREE.MeshStandardMaterial({
    color: 0xffe4a0,
    emissive: 0xffab33,
    emissiveIntensity: 0.95,
  });
  const cordMat = new THREE.LineBasicMaterial({ color: 0x2c241e });
  [
    [-3.0, -4.1],
    [3.0, -4.1],
    [0, 1.2],
    [0, 4.6],
  ].forEach(([lx, lz]) => {
    const line = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(lx, 5.2, lz),
        new THREE.Vector3(lx, 3.65, lz),
      ]),
      cordMat
    );
    group.add(line);
    const bulb = new THREE.Mesh(bulbGeo, bulbMat);
    bulb.position.set(lx, 3.6, lz);
    group.add(bulb);
  });

  // Curated props + Wall Frames (all transformable!)
  const placements = [
    ['display_box', -2.6, 1.07, -4.1, 0.1, 0xc83e26],
    ['display_box', -1.0, 1.07, -4.1, -0.2, 0x1e56a8],
    ['display_box', 1.8, 1.07, -4.1, 0.15, 0xe0a526],
    ['newspaper_stack', -0.35, 0.9, 1.2, 0.1],
    ['newspaper_stack', 0.45, 0.9, 1.2, -0.25],
    ['magazine_rack', -5.0, 0.94, 0.2, Math.PI / 2, 0x1f5f4b],
    ['magazine_rack', 5.0, 0.94, 1.4, -Math.PI / 2, 0x6b4426],
    ['soda_crate', 6.2, 0, -4.4, 0.1, 0xd83a2e],
    ['cardboard_box', -6.2, 0, -5.8, 0.1],
    ['cardboard_box', -5.2, 0, -5.8, -0.15],
    ['cafe_stool', -2.2, 0, -2.5, 0.2, 0x1f5f4b],
    ['cafe_stool', 2.2, 0, -2.5, -0.2, 0x7c4824],
    ['olive_plant', -6.2, 0, 5.6, 0.4],
    ['olive_plant', 6.2, 0, 5.6, 0.9],

    // Transformable Wall Frames on all 4 walls!
    ['wall_frame', -7.24, 1.85, -2.4, Math.PI / 2, 0x7c4824],
    ['wall_frame', -7.24, 1.85, 3.0, Math.PI / 2, 0x1f5f4b],
    ['wall_frame', 7.24, 1.85, -2.4, -Math.PI / 2, 0xc85a32],
    ['wall_frame', 7.24, 1.85, 3.0, -Math.PI / 2, 0x1e4fa8],
    ['wall_frame', -5.6, 1.9, -7.24, 0, 0xd4a438],
    ['wall_frame', 0, 1.9, 7.24, Math.PI, 0x7c4824],
    ['wall_frame', -3.8, 1.9, 7.24, Math.PI, 0x1f5f4b],
    ['wall_frame', 3.8, 1.9, 7.24, Math.PI, 0xc85a32],
  ];
  placements._withY = true;
  placeProps(group, worldProps, placements);

  const propSpawns = [
    new THREE.Vector3(-3.0, 0, 3.4),
    new THREE.Vector3(3.0, 0, 3.4),
    new THREE.Vector3(-6.2, 0, 1.0),
    new THREE.Vector3(6.2, 0, 1.0),
    new THREE.Vector3(0, 0, -1.6),
  ];

  const hunterSpawn = new THREE.Vector3(0, 0, 5.6);

  // Scatter 36 randomized Bureau de Tabac props (including the new prop variety!)
  const tabacPool = [
    'newspaper_stack', 'magazine_rack', 'display_box', 'cardboard_box',
    'soda_crate', 'water_pack', 'cafe_stool', 'straw_basket',
    'brass_lantern', 'wet_floor_sign', 'cereal_box', 'terracotta_pot',
    'traffic_cone', 'trash_bin', 'paint_bucket', 'fire_extinguisher',
    'toolbox', 'umbrella_stand', 'cake_stand', 'coffee_machine',
    'toy_football', 'desk_fan',
  ];
  const tabacColors = [0x1f5f4b, 0x7c4824, 0xc83e26, 0x1e56a8, 0xe0a526, 0x3b4844];
  scatterRandomProps(
    group,
    worldProps,
    colliders,
    6.4,
    [...propSpawns, hunterSpawn],
    tabacPool,
    tabacColors,
    36,
    seed
  );

  scene.add(group);

  return {
    group,
    colliders,
    worldProps,
    propSpawns,
    hunterSpawn,
    bounds: 6.7,
  };
}

function buildSuperetteMap(scene, seed = 1337) {
  const group = new THREE.Group();
  const colliders = [];
  const worldProps = [];

  const addBox = (w, h, d, x, y, z, color, collide = true, roughness = 0.72) => {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      new THREE.MeshStandardMaterial({ color, roughness, metalness: 0.06 })
    );
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
    if (collide) {
      colliders.push({
        minX: x - w / 2,
        maxX: x + w / 2,
        minZ: z - d / 2,
        maxZ: z + d / 2,
        maxY: y + h / 2,
      });
    }
    return mesh;
  };

  // Cream & beige checkered tiled supermarket floor
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(30, 30),
    new THREE.MeshStandardMaterial({
      map: makeCheckerTexture('#f6f0e2', '#e0d3b8', 12),
      roughness: 0.55,
    })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  group.add(floor);

  // Outer walls with teal-green lower accent paneling
  const wallH = 6.2;
  addBox(30, wallH, 1.0, 0, wallH / 2, -14.5, 0xf5efe2);
  addBox(30, wallH, 1.0, 0, wallH / 2, 14.5, 0xeee5d2);
  addBox(1.0, wallH, 30, -14.5, wallH / 2, 0, 0xf2ebdc);
  addBox(1.0, wallH, 30, 14.5, wallH / 2, 0, 0xf2ebdc);

  // Teal lower accent strips on all walls
  const teal = 0x568d88;
  addBox(28.8, 1.65, 0.14, 0, 0.825, -13.92, teal, false, 0.5);
  addBox(0.14, 1.65, 28.8, -13.92, 0.825, 0, teal, false, 0.5);
  addBox(0.14, 1.65, 28.8, 13.92, 0.825, 0, teal, false, 0.5);
  addBox(28.8, 1.4, 0.14, 0, 0.7, 13.92, teal, false, 0.5);

  // South glass storefront windows & entrance frame
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xbce6ee,
    transparent: true,
    opacity: 0.42,
    roughness: 0.12,
  });
  [-8.5, 8.5].forEach((gx) => {
    const pane = new THREE.Mesh(new THREE.BoxGeometry(6.5, 3.2, 0.16), glassMat);
    pane.position.set(gx, 2.8, 13.9);
    group.add(pane);
  });
  // Teal entrance awning over south door
  const doorAwning = new THREE.Mesh(
    new THREE.BoxGeometry(5.6, 0.14, 1.8),
    new THREE.MeshStandardMaterial({ map: makeAwningTexture('#568d88', '#fbf5e8'), roughness: 0.7 })
  );
  doorAwning.position.set(0, 3.7, 13.1);
  doorAwning.rotation.x = -0.2;
  group.add(doorAwning);

  // Glowing "SUPÉRETTE" sign on the north back wall
  const signMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(10.5, 2.8),
    new THREE.MeshStandardMaterial({
      map: makeSignTexture('SUPÉRETTE', '#2c5a56', '#ffe794', 'ALIMENTATION • BOISSONS • FRAIS'),
      emissive: 0x163330,
      emissiveIntensity: 0.55,
      roughness: 0.38,
    })
  );
  signMesh.position.set(1.2, 4.35, -13.9);
  group.add(signMesh);

  // Back storage partition wall (west corner)
  addBox(1.0, 4.0, 6.2, -7.2, 2.0, -10.8, 0xf2ebdc);
  addBox(1.08, 1.65, 6.28, -7.2, 0.825, -10.8, teal, false, 0.5);

  // 3 Central Shopping Aisles (climbable shelving units filled with colorful product rows!)
  const addAisle = (x, z) => {
    addBox(1.7, 1.15, 7.6, x, 0.575, z, 0xf0e8d8, true, 0.55); // lower climbable base
    // Colorful product rows along both sides (non-colliding decorative boxes)
    const boxColors = [0xd84632, 0xe4a826, 0x2675b8, 0x2b9e78, 0x8f4ea8, 0xe87b26];
    for (let s = 0; s < 3; s++) {
      const sy = 0.25 + s * 0.36;
      for (let i = -3; i <= 3; i++) {
        const col = boxColors[(i + s * 2 + 12) % boxColors.length];
        const prodL = new THREE.Mesh(
          new THREE.BoxGeometry(0.28, 0.26, 0.72),
          new THREE.MeshStandardMaterial({ color: col, roughness: 0.55 })
        );
        prodL.position.set(x - 0.78, sy, z + i * 0.96);
        const prodR = prodL.clone();
        prodR.position.x = x + 0.78;
        prodR.material = new THREE.MeshStandardMaterial({
          color: boxColors[(i + s * 3 + 15) % boxColors.length],
          roughness: 0.55,
        });
        group.add(prodL, prodR);
      }
    }
  };
  addAisle(-5.0, -1.2);
  addAisle(0.0, -1.2);
  addAisle(5.0, -1.2);

  // Right Wall: Tall glowing chilled drink fridges
  const fridgeGlow = new THREE.MeshStandardMaterial({
    color: 0xdff6ff,
    emissive: 0x7fd4e6,
    emissiveIntensity: 0.42,
    roughness: 0.18,
  });
  for (let i = 0; i < 4; i++) {
    const fz = -6.2 + i * 3.1;
    addBox(1.8, 3.3, 2.7, 13.0, 1.65, fz, 0x3b4248, true, 0.35);
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.6, 2.3), fridgeGlow);
    door.position.set(12.06, 1.75, fz);
    group.add(door);
  }

  // Front Checkout Register Counter with conveyor belt
  addBox(4.8, 0.98, 1.5, 6.2, 0.49, 9.2, 0xe6dcc8, true, 0.5);
  addBox(2.2, 0.08, 1.1, 5.2, 1.0, 9.2, 0x2c3035, false, 0.4); // conveyor belt
  addBox(0.75, 0.52, 0.6, 7.6, 1.24, 9.2, 0x2a2f36, false, 0.3); // register terminal

  // Warm overhead fluorescent light strips
  const stripMat = new THREE.MeshStandardMaterial({
    color: 0xfff8dc,
    emissive: 0xffe49e,
    emissiveIntensity: 0.85,
  });
  [-8, -1, 6].forEach((lz) => {
    [-6, 6].forEach((lx) => {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.14, 0.38), stripMat);
      strip.position.set(lx, 5.65, lz);
      group.add(strip);
    });
  });

  // Curated supermarket props (produce wall, storage corner, entrance carts/baskets, shelf snacks)
  const placements = [
    // Left Wall: Fresh produce crates
    ['orange_crate', -12.4, 0, -4.5, Math.PI / 2],
    ['orange_crate', -12.4, 0, -2.8, Math.PI / 2],
    ['orange_crate', -12.4, 0, -1.1, Math.PI / 2],
    ['orange_crate', -12.4, 0, 0.6, Math.PI / 2],
    ['orange_crate', -12.4, 0, 2.3, Math.PI / 2],
    ['soda_crate', -12.4, 0, 4.4, Math.PI / 2, 0xd83a2e],
    ['soda_crate', -12.4, 0, 5.6, Math.PI / 2, 0x239c80],

    // Back storage corner: stacked cardboard boxes & blue water packs
    ['cardboard_box', -5.4, 0, -12.4, 0.1],
    ['cardboard_box', -4.2, 0, -12.4, -0.05],
    ['cardboard_box', -5.4, 0.56, -12.4, 0.25],
    ['cardboard_box', -3.0, 0, -12.4, 0.15],
    ['water_pack', -1.2, 0, -12.2, 0.05],
    ['water_pack', 0.2, 0, -12.2, -0.08],
    ['water_pack', 1.6, 0, -12.2, 0.02],
    ['water_pack', 3.0, 0, -12.2, -0.05],
    ['soda_crate', 4.6, 0, -12.2, 0.1, 0x1e56a8],
    ['soda_crate', 5.8, 0, -12.2, -0.1, 0xd83a2e],

    // Entrance carts & baskets
    ['shopping_cart', -4.2, 0, 10.6, 0.35, 0xd4382c],
    ['shopping_cart', -2.6, 0, 10.9, -0.25, 0x1e56a8],
    ['shopping_basket', 9.2, 0, 9.2, 0.2, 0xd4382c],
    ['shopping_basket', 10.1, 0, 9.2, -0.1, 0x1e56a8],
    ['wet_floor_sign', 1.2, 0, 7.6, 0.4],
    ['wet_floor_sign', -9.2, 0, -2.5, -0.5],

    // Snacks sitting on top of the climbable central shelves
    ['cereal_box', -5.0, 1.15, -3.5, 0.1, 0xe0a526],
    ['cereal_box', -5.0, 1.15, -0.5, -0.2, 0xc83e26],
    ['cereal_box', 0.0, 1.15, -2.8, 0.15, 0x1e56a8],
    ['cereal_box', 0.0, 1.15, 1.4, -0.1, 0x239c80],
    ['cereal_box', 5.0, 1.15, -2.0, 0.2, 0x8f4ea8],
    ['cereal_box', 5.0, 1.15, 1.2, -0.15, 0xe0a526],
    ['baguette_basket', -10.8, 0, -9.8, 0.2],
    ['baguette_basket', -9.4, 0, -9.8, -0.3],
    ['spice_sack', -12.0, 0, -7.8, 0.1, 0xd89b1c],
    ['spice_sack', -12.0, 0, -6.6, -0.15, 0xc83e26],

    // Wall Frames (transformable!)
    ['wall_frame', -13.86, 2.0, -7.5, Math.PI / 2, 0x568d88],
    ['wall_frame', -13.86, 2.0, 7.2, Math.PI / 2, 0x7c4824],
    ['wall_frame', 13.86, 2.0, -9.8, -Math.PI / 2, 0x1e4fa8],
    ['wall_frame', -6.62, 1.9, -10.8, Math.PI / 2, 0xc85a32],
    ['wall_frame', 9.2, 2.0, -13.84, 0, 0x7c4824],
    ['wall_frame', -10.5, 2.0, -13.84, 0, 0xd4a438],
  ];
  placements._withY = true;
  placeProps(group, worldProps, placements);

  const propSpawns = [
    new THREE.Vector3(-8.5, 0, 4.5),
    new THREE.Vector3(8.5, 0, 4.5),
    new THREE.Vector3(-9.5, 0, -6.5),
    new THREE.Vector3(8.5, 0, -8.5),
    new THREE.Vector3(-2.5, 0, 5.2),
  ];

  const hunterSpawn = new THREE.Vector3(0, 0, 11.4);

  // Scatter 70+ randomized supermarket props every single round!
  const superettePool = [
    'shopping_cart', 'shopping_basket', 'water_pack', 'cardboard_box',
    'cereal_box', 'wet_floor_sign', 'soda_crate', 'orange_crate',
    'baguette_basket', 'spice_sack', 'condiment_set', 'cafe_stool',
    'straw_basket', 'wooden_barrel', 'traffic_cone', 'trash_bin',
    'paint_bucket', 'fire_extinguisher', 'toolbox', 'umbrella_stand',
    'cake_stand', 'coffee_machine', 'toy_football', 'desk_fan',
  ];
  const superetteColors = [0xd4382c, 0x1e56a8, 0x239c80, 0xe0a526, 0xc49560, 0x8f4ea8, 0x568d88];
  scatterRandomProps(
    group,
    worldProps,
    colliders,
    12.8,
    [...propSpawns, hunterSpawn],
    superettePool,
    superetteColors,
    70,
    seed
  );

  scene.add(group);

  return {
    group,
    colliders,
    worldProps,
    propSpawns,
    hunterSpawn,
    bounds: 13.3,
  };
}

function buildKarantikaShopMap(scene, seed = 1337) {
  const group = new THREE.Group();
  const colliders = [];
  const worldProps = [];

  const addBox = (w, h, d, x, y, z, color, collide = true, roughness = 0.84) => {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      new THREE.MeshStandardMaterial({ color, roughness, metalness: 0.05 })
    );
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
    if (collide) {
      colliders.push({
        minX: x - w / 2,
        maxX: x + w / 2,
        minZ: z - d / 2,
        maxZ: z + d / 2,
        maxY: y + h / 2,
      });
    }
    return mesh;
  };

  // Checkered shop floor & warm sidewalk outside
  const shopFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(36, 36),
    new THREE.MeshStandardMaterial({
      map: makeCheckerTexture('#f8eed8', '#cfa87a', 14),
      roughness: 0.68,
    })
  );
  shopFloor.rotation.x = -Math.PI / 2;
  shopFloor.receiveShadow = true;
  group.add(shopFloor);

  // Outer perimeter sunlit walls (cozy neighborhood street courtyard)
  const wallH = 6.8;
  addBox(36, wallH, 1.2, 0, wallH / 2, -17.4, 0xf6ead4);
  addBox(36, wallH, 1.2, 0, wallH / 2, 17.4, 0xeedcc0);
  addBox(1.2, wallH, 36, -17.4, wallH / 2, 0, 0xf2e4cc);
  addBox(1.2, wallH, 36, 17.4, wallH / 2, 0, 0xefd8b8);

  // Red & white tiled lower wainscoting on north back wall
  addBox(34.6, 2.2, 0.16, 0, 1.1, -16.7, 0xc84b31, false, 0.55);

  // Big glowing "KARANTIKA" sign behind the main counter!
  const signMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(11.5, 3.2),
    new THREE.MeshStandardMaterial({
      map: makeSignTexture('KARANTIKA', '#b83222', '#ffe074', 'CHAUDE • HARISSA • CUMIN • PAIN'),
      emissive: 0x3b1208,
      emissiveIntensity: 0.6,
      roughness: 0.4,
    })
  );
  signMesh.position.set(0, 4.9, -16.68);
  group.add(signMesh);

  // Main Karantika Serving Counter (North)
  addBox(14.5, 1.02, 2.2, 0, 0.51, -10.8, 0xe8d9be, true, 0.52);
  addBox(14.7, 0.1, 2.4, 0, 1.05, -10.8, 0xd1d7de, false, 0.25); // stainless top
  // Front red stripe
  addBox(14.54, 0.28, 0.08, 0, 0.72, -9.68, 0xc83e26, false, 0.5);

  // Big Karantika Baking Oven behind the counter
  addBox(4.8, 2.8, 2.2, -2.5, 1.4, -15.4, 0x3a3f46, true, 0.42);
  addBox(3.8, 0.6, 0.14, -2.5, 1.75, -14.28, 0xff9b36, false, 0.2); // oven glow window
  addBox(3.8, 0.6, 0.14, -2.5, 0.9, -14.28, 0xff8224, false, 0.2);

  // Cold Soda Fridge (East behind counter)
  addBox(2.4, 3.2, 1.5, 5.2, 1.6, -15.6, 0xdde5ed, true, 0.35);
  addBox(1.9, 2.4, 0.12, 5.2, 1.65, -14.8, 0x7fd4e6, false, 0.18);

  // Striped red/cream awning over the storefront counter
  const awning = new THREE.Mesh(
    new THREE.BoxGeometry(16, 0.14, 3.2),
    new THREE.MeshStandardMaterial({
      map: makeAwningTexture('#c83e26', '#fbf5e8'),
      roughness: 0.75,
    })
  );
  awning.position.set(0, 3.55, -10.2);
  awning.rotation.x = 0.22;
  awning.castShadow = true;
  group.add(awning);

  // Storage & Side Dining Divider Walls (great hide-and-seek lanes!)
  addBox(1.2, 3.6, 8.5, -10.2, 1.8, -5.2, 0xf2e2c4);
  addBox(1.2, 3.6, 7.5, 10.2, 1.8, 3.2, 0xe8b878);
  addBox(5.5, 3.0, 1.2, -5.8, 1.5, 8.8, 0xe6d4b5);
  addBox(5.5, 3.0, 1.2, 5.8, 1.5, 8.8, 0xe6d4b5);

  // Cozy Karantika dining tables (low pillars with tabletops)
  const addDiningTable = (x, z) => {
    addBox(1.6, 0.08, 1.6, x, 0.76, z, 0xfaf2e2, true, 0.45);
    addBox(0.22, 0.72, 0.22, x, 0.36, z, 0x3b332d, false, 0.5);
  };
  addDiningTable(-5.2, -3.5);
  addDiningTable(0, -1.8);
  addDiningTable(5.2, -3.5);
  addDiningTable(-5.2, 3.4);
  addDiningTable(5.2, 3.4);
  addDiningTable(0, 12.2);

  // Hanging warm pendant lamps
  const bulbGeo = new THREE.SphereGeometry(0.22, 10, 10);
  const bulbMat = new THREE.MeshStandardMaterial({
    color: 0xffe4a0,
    emissive: 0xffab33,
    emissiveIntensity: 0.95,
  });
  const cordMat = new THREE.LineBasicMaterial({ color: 0x2c241e });
  [
    [-5.2, -3.5],
    [0, -1.8],
    [5.2, -3.5],
    [-4.5, -10.4],
    [0, -10.4],
    [4.5, -10.4],
    [0, 5.5],
  ].forEach(([lx, lz]) => {
    const line = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(lx, 6.8, lz),
        new THREE.Vector3(lx, 4.4, lz),
      ]),
      cordMat
    );
    group.add(line);
    const bulb = new THREE.Mesh(bulbGeo, bulbMat);
    bulb.position.set(lx, 4.35, lz);
    group.add(bulb);
  });

  // Props scattered across the Karantika Shop (floor + tabletops/counter!)
  const placements = [
    // Countertop trays & condiments
    ['karantika_tray', -4.2, 1.1, -10.8, 0.1],
    ['karantika_tray', -1.8, 1.1, -10.8, 0.5],
    ['karantika_tray', 0.8, 1.1, -10.8, -0.2],
    ['karantika_tray', 3.4, 1.1, -10.8, 0.4],
    ['condiment_set', -3.0, 1.1, -10.2, 0.2],
    ['condiment_set', 2.2, 1.1, -10.2, -0.3],
    ['baguette_basket', 5.6, 1.1, -10.6, 0.2],

    // Floor karantika props & kitchen storage
    ['karantika_tray', -8.8, 0, -13.5, 0.4],
    ['gas_cylinder', -14.2, 0, -13.2, 0, 0x1e5cb3],
    ['gas_cylinder', -13.4, 0, -13.2, 0, 0xc83e26],
    ['gas_cylinder', -12.6, 0, -13.2, 0, 0x1e5cb3],
    ['gas_cylinder', 13.8, 0, -12.8, 0, 0x1e5cb3],
    ['gas_cylinder', 14.5, 0, -12.0, 0, 0x239c80],
    ['soda_crate', -13.8, 0, -8.2, 0.1, 0xd83a2e],
    ['soda_crate', -13.8, 0, -7.2, -0.1, 0x1e56a8],
    ['soda_crate', 13.6, 0, -6.5, 0.3, 0x239c80],
    ['soda_crate', 13.6, 0, -5.5, 0, 0xd83a2e],
    ['soda_crate', 13.6, 0, 6.2, 0.2, 0x1e56a8],
    ['soda_crate', -12.5, 0, 10.6, -0.2, 0xd83a2e],
    ['baguette_basket', -7.8, 0, -9.2, 0.2],
    ['baguette_basket', 8.0, 0, -9.4, -0.3],
    ['baguette_basket', -2.4, 0, -8.2, 0.5],
    ['baguette_basket', 11.8, 0, 1.8, 0.4],
    ['condiment_set', -5.2, 0.8, -3.5, 0.1],
    ['condiment_set', 0, 0.8, -1.8, 0.4],
    ['condiment_set', 5.2, 0.8, -3.5, -0.2],
    ['condiment_set', -5.2, 0.8, 3.4, 0.2],
    ['condiment_set', 5.2, 0.8, 3.4, 0.3],
    ['condiment_set', 0, 0.8, 12.2, 0],

    // Dining stools & chairs
    ['cafe_stool', -6.5, 0, -3.5, 0.2, 0xc83e26],
    ['cafe_stool', -3.9, 0, -3.5, -0.4, 0x1e4fa8],
    ['cafe_stool', 3.9, 0, -3.5, 0.3, 0x239c80],
    ['cafe_stool', 6.5, 0, -3.5, 0.1, 0xc83e26],
    ['cafe_stool', -1.3, 0, -1.8, 0.2, 0xe0a526],
    ['cafe_stool', 1.3, 0, -1.8, -0.2, 0x1e4fa8],
    ['cafe_chair', -5.2, 0, 2.0, 0.2, 0x1e56a8],
    ['cafe_chair', -5.2, 0, 4.8, Math.PI, 0xc83e26],
    ['cafe_chair', 5.2, 0, 2.0, -0.1, 0x239c80],
    ['cafe_chair', 5.2, 0, 4.8, Math.PI, 0x1e56a8],
    ['cafe_chair', -1.3, 0, 12.2, Math.PI / 2, 0xc83e26],
    ['cafe_chair', 1.3, 0, 12.2, -Math.PI / 2, 0x239c80],

    // Classic Algerian extra cover
    ['vintage_scooter', -12.6, 0, 13.8, 1.3, 0xc83e26],
    ['vintage_scooter', 12.6, 0, 13.5, -1.4, 0x1e4fa8],
    ['olive_plant', -9.2, 0, 8.8, 0.4],
    ['olive_plant', 9.2, 0, 8.8, 0.9],
    ['terracotta_pot', -2.6, 0, 8.8, 0, 0xc8643c],
    ['terracotta_pot', 2.6, 0, 8.8, 0, 0xc8643c],
    ['wooden_barrel', -14.2, 0, 2.2, 0],
    ['wooden_barrel', -14.2, 0, 3.2, 0.4],
    ['orange_crate', 12.8, 0, -1.5, 0.2],
    ['spice_sack', -12.4, 0, -1.8, 0.1, 0xd89b1c],
    ['spice_sack', -12.4, 0, -0.7, -0.2, 0xc83e26],
    ['spice_sack', 12.4, 0, 9.8, 0.3, 0xd87c24],
    ['brass_lantern', -8.8, 0, -4.6, 0],
    ['brass_lantern', 8.8, 0, -4.6, 0],
    ['karantika_tray', 2.0, 0, 4.2, 0.6],
    ['karantika_tray', -8.5, 0, 1.6, 0.2],
    ['floor_cushion', -11.5, 0, 5.8, 0.1, 0xb83c32],
    ['floor_cushion', 11.4, 0, -9.2, 0.3, 0x1e4fa8],

    // Wall Frames (transformable!)
    ['wall_frame', -16.72, 2.0, -8.5, Math.PI / 2, 0xc83e26],
    ['wall_frame', -16.72, 2.0, 4.5, Math.PI / 2, 0x1e4fa8],
    ['wall_frame', 16.72, 2.0, -6.5, -Math.PI / 2, 0x7c4824],
    ['wall_frame', 16.72, 2.0, 6.2, -Math.PI / 2, 0x239c80],
    ['wall_frame', -10.2, 2.0, -16.72, 0, 0xd4a438],
    ['wall_frame', 10.6, 2.0, -16.72, 0, 0xc83e26],
    ['wall_frame', -9.52, 1.9, -5.2, Math.PI / 2, 0x7c4824],
    ['wall_frame', 9.52, 1.9, 3.2, -Math.PI / 2, 0x1e4fa8],
  ];
  placements._withY = true;
  placeProps(group, worldProps, placements);

  const propSpawns = [
    new THREE.Vector3(-6, 0, 5.5),
    new THREE.Vector3(6, 0, 5.5),
    new THREE.Vector3(-12.5, 0, 5),
    new THREE.Vector3(12.5, 0, -3),
    new THREE.Vector3(0, 0, 2.8),
  ];

  const hunterSpawn = new THREE.Vector3(0, 0, 13.8);

  // Scatter 65+ additional randomized props every round so Karantika Shop is packed & never identical!
  const karantikaPool = [
    'karantika_tray', 'soda_crate', 'baguette_basket', 'condiment_set',
    'gas_cylinder', 'cafe_stool', 'cafe_chair', 'spice_sack',
    'wooden_barrel', 'orange_crate', 'brass_lantern', 'straw_basket',
    'floor_cushion', 'terracotta_pot', 'olive_plant', 'amphora_jar',
    'traffic_cone', 'trash_bin', 'paint_bucket', 'fire_extinguisher',
    'toolbox', 'umbrella_stand', 'cake_stand', 'coffee_machine',
    'toy_football', 'desk_fan',
  ];
  const karantikaColors = [0xc83e26, 0x1e56a8, 0x239c80, 0xe0a526, 0xc4683f, 0xd89b1c, 0xb83c32];
  scatterRandomProps(
    group,
    worldProps,
    colliders,
    15.6,
    [...propSpawns, hunterSpawn],
    karantikaPool,
    karantikaColors,
    65,
    seed
  );

  scene.add(group);

  return {
    group,
    colliders,
    worldProps,
    propSpawns,
    hunterSpawn,
    bounds: 15.8,
  };
}

function buildAlgerianStreetMap(scene, seed = 1337) {
  const group = new THREE.Group();
  const colliders = [];
  const worldProps = [];

  const addBox = (w, h, d, x, y, z, color, collide = true, roughness = 0.86) => {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      new THREE.MeshStandardMaterial({ color, roughness, metalness: 0.04 })
    );
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
    if (collide) {
      colliders.push({
        minX: x - w / 2,
        maxX: x + w / 2,
        minZ: z - d / 2,
        maxZ: z + d / 2,
        maxY: y + h / 2,
      });
    }
    return mesh;
  };

  // Warm sunlit ground
  const cobbleTex = makeCobbleTexture();
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(66, 66),
    new THREE.MeshStandardMaterial({ map: cobbleTex, roughness: 0.94 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  group.add(ground);

  // Zellige center plaza
  const plaza = new THREE.Mesh(
    new THREE.CircleGeometry(7.6, 32),
    new THREE.MeshStandardMaterial({
      map: makeZelligeTexture(),
      roughness: 0.75,
    })
  );
  plaza.rotation.x = -Math.PI / 2;
  plaza.position.y = 0.015;
  plaza.receiveShadow = true;
  group.add(plaza);

  // Central Mediterranean Fountain
  const fountainGroup = new THREE.Group();
  const basin = new THREE.Mesh(
    new THREE.CylinderGeometry(2.15, 2.25, 0.78, 8),
    new THREE.MeshStandardMaterial({ color: 0x1e55a8, roughness: 0.45 })
  );
  basin.position.y = 0.39;
  basin.castShadow = true;
  basin.receiveShadow = true;
  const water = new THREE.Mesh(
    new THREE.CylinderGeometry(1.9, 1.9, 0.08, 16),
    new THREE.MeshStandardMaterial({
      color: 0x3ec4b6,
      roughness: 0.12,
      metalness: 0.1,
      transparent: true,
      opacity: 0.85,
    })
  );
  water.position.y = 0.72;
  const centerPillar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.42, 1.5, 10),
    new THREE.MeshStandardMaterial({ color: 0xf4ead8, roughness: 0.75 })
  );
  centerPillar.position.y = 1.05;
  centerPillar.castShadow = true;
  const topBowl = new THREE.Mesh(
    new THREE.CylinderGeometry(0.75, 0.25, 0.28, 12),
    new THREE.MeshStandardMaterial({ color: 0xf4ead8, roughness: 0.65 })
  );
  topBowl.position.y = 1.75;
  fountainGroup.add(basin, water, centerPillar, topBowl);
  group.add(fountainGroup);
  colliders.push({
    minX: -2.15,
    maxX: 2.15,
    minZ: -2.15,
    maxZ: 2.15,
    maxY: 1.9,
  });

  // Perimeter sunlit Mediterranean walls
  const wallH = 7.2;
  addBox(48, wallH, 1.4, 0, wallH / 2, -23, 0xf2e4cc);
  addBox(48, wallH, 1.4, 0, wallH / 2, 23, 0xe8d5b8);
  addBox(1.4, wallH, 48, -23, wallH / 2, 0, 0xeddcc0);
  addBox(1.4, wallH, 48, 23, wallH / 2, 0, 0xf0e0c6);

  const buildFacade = (x, z, w, h, d, wallColor, doorColor = 0x1e4fa8, awningColor = null) => {
    addBox(w, h, d, x, h / 2, z, wallColor, true, 0.88);
    addBox(w + 0.35, 0.42, d + 0.35, x, h + 0.21, z, 0xc35d35, false, 0.82);

    const faceZ = z < 0 ? z + d / 2 + 0.04 : z - d / 2 - 0.04;
    const door = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 2.55, 0.14),
      new THREE.MeshStandardMaterial({ color: doorColor, roughness: 0.62 })
    );
    door.position.set(x, 1.28, faceZ);
    group.add(door);

    const win = new THREE.Mesh(
      new THREE.BoxGeometry(1.3, 1.35, 0.14),
      new THREE.MeshStandardMaterial({ color: doorColor, roughness: 0.6 })
    );
    win.position.set(x, Math.min(h - 1.5, 4.7), faceZ);
    group.add(win);

    if (awningColor) {
      const awning = new THREE.Mesh(
        new THREE.BoxGeometry(Math.min(w - 0.6, 5.4), 0.12, 2.3),
        new THREE.MeshStandardMaterial({
          map: makeAwningTexture(awningColor, '#fbf5e8'),
          roughness: 0.8,
        })
      );
      awning.position.set(x, 3.05, z < 0 ? z + d / 2 + 1.05 : z - d / 2 - 1.05);
      awning.rotation.x = z < 0 ? 0.22 : -0.22;
      awning.castShadow = true;
      group.add(awning);
    }
  };

  buildFacade(-11.5, -18.5, 9.5, 6.8, 7.2, 0xf6ebd6, 0x1e4fa8, '#1e4fa8');
  buildFacade(10.5, -18.5, 10.0, 7.6, 7.2, 0xe8b878, 0x227f75, '#c85a32');
  buildFacade(-12, 18.5, 9.0, 7.2, 7.0, 0xefd7b6, 0x1c519f, '#239c80');
  buildFacade(11.5, 18.5, 9.2, 6.4, 7.0, 0xf7eee0, 0xc85a32, '#1e4fa8');

  addBox(4.8, 5.8, 4.2, -16.5, 2.9, -4.5, 0xe5b980);
  addBox(5.1, 0.4, 4.5, -16.5, 6.0, -4.5, 0xc35d35, false);
  addBox(4.4, 6.2, 4.8, -16.5, 3.1, 6.5, 0xf5ebd8);
  addBox(4.7, 0.4, 5.1, -16.5, 6.4, 6.5, 0xc35d35, false);
  addBox(4.6, 6.0, 4.6, 16.5, 3.0, -5.2, 0xf2e4cc);
  addBox(4.9, 0.4, 4.9, 16.5, 6.2, -5.2, 0xc35d35, false);
  addBox(4.6, 5.5, 4.2, 16.5, 2.75, 5.8, 0xe2ae72);
  addBox(4.9, 0.4, 4.5, 16.5, 5.7, 5.8, 0xc35d35, false);

  const addStall = (x, z, rotY, colorHex) => {
    const sg = new THREE.Group();
    sg.position.set(x, 0, z);
    sg.rotation.y = rotY;
    const counter = new THREE.Mesh(
      new THREE.BoxGeometry(3.2, 0.96, 1.3),
      new THREE.MeshStandardMaterial({ color: 0x9b6b3e, roughness: 0.85 })
    );
    counter.position.y = 0.48;
    counter.castShadow = true;
    counter.receiveShadow = true;
    sg.add(counter);

    const poleGeo = new THREE.CylinderGeometry(0.05, 0.05, 2.6, 6);
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x6b4728 });
    [
      [-1.48, -0.52],
      [1.48, -0.52],
      [-1.48, 0.52],
      [1.48, 0.52],
    ].forEach(([px, pz]) => {
      const p = new THREE.Mesh(poleGeo, poleMat);
      p.position.set(px, 1.3, pz);
      sg.add(p);
    });

    const roof = new THREE.Mesh(
      new THREE.BoxGeometry(3.5, 0.14, 1.8),
      new THREE.MeshStandardMaterial({
        map: makeAwningTexture(colorHex, '#fbf5e8'),
        roughness: 0.8,
      })
    );
    roof.position.y = 2.62;
    roof.rotation.x = 0.14;
    roof.castShadow = true;
    sg.add(roof);
    group.add(sg);

    const halfW = Math.abs(Math.cos(rotY)) > 0.5 ? 1.65 : 0.72;
    const halfD = Math.abs(Math.cos(rotY)) > 0.5 ? 0.72 : 1.65;
    colliders.push({
      minX: x - halfW,
      maxX: x + halfW,
      minZ: z - halfD,
      maxZ: z + halfD,
      maxY: 0.96,
    });
  };

  addStall(-9.2, -2.0, Math.PI / 2, '#c85a32');
  addStall(9.4, 2.5, -Math.PI / 2, '#239c80');
  addStall(0, 14.5, 0, '#1e4fa8');

  const addTree = (x, z, scale = 1) => {
    const tg = new THREE.Group();
    tg.position.set(x, 0, z);
    tg.scale.setScalar(scale);
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.28, 3.8, 8),
      new THREE.MeshStandardMaterial({ color: 0x7b5b3c, roughness: 0.92 })
    );
    trunk.position.y = 1.9;
    trunk.castShadow = true;
    tg.add(trunk);

    const crownColors = [0x4c8248, 0x5c9655, 0x3d6e3a];
    [
      [0, 4.1, 0, 1.35],
      [0.8, 3.8, 0.5, 0.95],
      [-0.75, 3.9, -0.45, 1.0],
    ].forEach(([cx, cy, cz, r], i) => {
      const c = new THREE.Mesh(
        new THREE.DodecahedronGeometry(r, 1),
        new THREE.MeshStandardMaterial({ color: crownColors[i], roughness: 0.85 })
      );
      c.position.set(cx, cy, cz);
      c.castShadow = true;
      tg.add(c);
    });
    group.add(tg);
    colliders.push({
      minX: x - 0.35 * scale,
      maxX: x + 0.35 * scale,
      minZ: z - 0.35 * scale,
      maxZ: z + 0.35 * scale,
      maxY: 4.5 * scale,
    });
  };

  addTree(-11.5, -10.2, 1.05);
  addTree(11.5, -10.2, 0.95);
  addTree(-11.2, 11.2, 0.92);
  addTree(11.8, 10.8, 1.1);

  const wireMat = new THREE.LineBasicMaterial({ color: 0x3a2e25 });
  const lanternGeo = new THREE.SphereGeometry(0.16, 8, 8);
  const lanternMat = new THREE.MeshStandardMaterial({
    color: 0xffdf99,
    emissive: 0xffa838,
    emissiveIntensity: 0.95,
  });
  [-8, 0, 8].forEach((z) => {
    const pts = [];
    for (let i = -8; i <= 8; i++) {
      const x = (i / 8) * 14.5;
      const sag = Math.cos((i / 8) * (Math.PI / 2)) * 1.15;
      pts.push(new THREE.Vector3(x, 6.2 - sag, z));
    }
    const line = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(pts),
      wireMat
    );
    group.add(line);
    for (let i = -6; i <= 6; i += 2) {
      const p = pts[i + 8];
      const bulb = new THREE.Mesh(lanternGeo, lanternMat);
      bulb.position.copy(p);
      group.add(bulb);
    }
  });

  const propPlacements = [
    ['mint_tea_table', -9.2, -12.6, 0.1, 0xd8a846],
    ['cafe_stool', -10.3, -12.5, 0.4, 0x1e4fa8],
    ['cafe_stool', -8.1, -12.5, -0.2, 0xc85a32],
    ['mint_tea_table', -12.5, -13.0, 0.5, 0xc89a3e],
    ['cafe_stool', -13.5, -12.2, 0.9, 0x239c80],
    ['mint_tea_table', 8.5, -12.8, 0.2, 0xd8a846],
    ['cafe_stool', 7.4, -12.6, 0.3, 0x239c80],
    ['cafe_stool', 9.6, -12.7, -0.4, 0x1e4fa8],
    ['vintage_scooter', 13.8, -12.4, -1.1, 0x239c80],
    ['vintage_scooter', -14.8, 12.2, 1.2, 0xc85a32],
    ['terracotta_pot', -5.4, -3.5, 0, 0xc8643c],
    ['olive_plant', 5.8, -3.2, 0.5],
    ['terracotta_pot', 5.2, 4.4, 1.2, 0xba5b32],
    ['olive_plant', -5.8, 4.1, 0.8],
    ['brass_lantern', -3.6, -5.2, 0],
    ['brass_lantern', 3.9, 5.1, 0],
    ['cafe_stool', 3.5, -2.5, 0.6, 0xe0a526],
    ['straw_basket', -3.8, 2.8, 0.4, 0x1e4fa8],
    ['orange_crate', -10.8, -4.4, 0.15],
    ['orange_crate', -10.9, -0.1, -0.2],
    ['wooden_barrel', -12.0, -3.4, 0],
    ['straw_basket', -11.6, 1.5, 0.7, 0xc85a32],
    ['rolled_rug', -13.1, -2.1, 0, 0xa8362a],
    ['orange_crate', 11.1, 0.8, -0.1],
    ['wooden_barrel', 12.0, 4.2, 0],
    ['wooden_barrel', 11.8, -2.2, 0],
    ['rolled_rug', 12.8, 1.9, 0, 0x1e4fa8],
    ['brass_lantern', 10.6, -5.4, 0],
    ['straw_basket', 11.5, 7.6, 0.2, 0x239c80],
    ['mint_tea_table', -8.8, 12.8, 0.3, 0xd8a846],
    ['cafe_stool', -7.8, 12.8, -0.5, 0x1e4fa8],
    ['orange_crate', 2.8, 13.6, 0.08],
    ['straw_basket', -2.6, 13.8, -0.3, 0xe0a526],
    ['olive_plant', 8.5, 13.1, 0.4],
    ['terracotta_pot', 6.4, 13.2, 0, 0xc8643c],
    ['wooden_barrel', -6.0, 14.2, 0],
    ['vintage_scooter', 0.2, -14.2, 1.55, 0x1e4fa8],
    ['terracotta_pot', -2.5, -13.8, 0, 0xc8643c],
    ['olive_plant', 3.4, -14.0, 0.2],
    ['spice_sack', -8.0, -3.2, 0.1, 0xd89b1c],
    ['spice_sack', -8.0, -2.1, -0.2, 0xc83e26],
    ['spice_sack', -8.0, -1.0, 0.3, 0x7ca038],
    ['spice_sack', 8.2, 1.4, -0.1, 0xe0a826],
    ['spice_sack', 8.2, 2.5, 0.2, 0xb83828],
    ['spice_sack', 8.2, 3.6, -0.3, 0xd87c24],
    ['amphora_jar', -14.2, -8.5, 0.4, 0xc4683f],
    ['amphora_jar', -13.6, -8.1, -0.3, 0xa85232],
    ['amphora_jar', 14.0, -8.6, 0.2, 0xc4683f],
    ['amphora_jar', 13.8, 9.2, -0.4, 0xb55c38],
    ['amphora_jar', -13.8, 9.8, 0.5, 0xc97044],
    ['amphora_jar', -4.2, -13.8, 0.1, 0xba5e36],
    ['amphora_jar', 4.6, 13.8, 0.2, 0xc4683f],
    ['cafe_chair', -9.2, -11.5, Math.PI, 0x1e56a8],
    ['cafe_chair', -12.5, -11.9, Math.PI + 0.3, 0x239c80],
    ['cafe_chair', 8.5, -11.7, Math.PI - 0.2, 0xc85a32],
    ['cafe_chair', -8.8, 11.7, 0.2, 0x1e56a8],
    ['cafe_chair', -9.8, 12.8, Math.PI / 2, 0xe0a526],
    ['floor_cushion', -5.4, -12.4, 0.2, 0xb83c32],
    ['floor_cushion', -4.5, -12.3, -0.3, 0x1e4fa8],
    ['floor_cushion', 5.2, -12.5, 0.1, 0x239c80],
    ['floor_cushion', 6.1, -12.2, 0.4, 0xe0a526],
    ['floor_cushion', 1.8, 12.2, 0.3, 0xb83c32],
    ['floor_cushion', -1.8, 12.4, -0.2, 0x1e4fa8],
    ['mint_tea_table', -4.9, -11.3, 0.0, 0xd8a846],
    ['mint_tea_table', 5.7, -11.3, 0.4, 0xc89a3e],
    ['wooden_barrel', -13.4, 3.8, 0],
    ['wooden_barrel', -13.5, 2.8, 0.5],
    ['wooden_barrel', 13.4, -3.4, 0],
    ['wooden_barrel', 13.2, -4.4, 0.2],
    ['orange_crate', -7.2, 7.6, 0.4],
    ['orange_crate', 7.4, -7.2, -0.5],
    ['orange_crate', 0.9, 13.4, -0.15],
    ['orange_crate', -1.1, 13.3, 0.2],
    ['brass_lantern', -6.8, 0.5, 0],
    ['brass_lantern', 6.9, -0.6, 0],
    ['brass_lantern', 0.4, -8.2, 0],
    ['brass_lantern', -0.4, 8.2, 0],
    ['straw_basket', 4.4, 3.2, 0.5, 0xc85a32],
    ['straw_basket', -4.5, -2.4, -0.4, 0x239c80],
    ['rolled_rug', -14.2, -0.6, 0.2, 0x1e4fa8],
    ['rolled_rug', 14.0, 0.4, -0.1, 0xa8362a],
    ['terracotta_pot', -7.6, 10.6, 0, 0xc8643c],
    ['terracotta_pot', 7.8, 10.2, 0, 0xba5b32],
    ['olive_plant', -1.6, -7.8, 0.4],
    ['olive_plant', 1.8, -7.8, 1.1],
    ['cafe_stool', 4.6, -4.8, 0.2, 0xc85a32],
    ['cafe_stool', -4.8, 5.2, -0.3, 0x239c80],
    ['vintage_scooter', -12.6, -15.0, 0.7, 0xe0a526],
    ['vintage_scooter', 13.2, 13.8, -2.4, 0x239c80],
  ];

  placeProps(group, worldProps, propPlacements);

  // Transformable Wall Frames on La Rue du Café facades & courtyard walls
  const streetFrames = [
    ['wall_frame', -14.02, 1.85, -4.5, Math.PI / 2, 0x1e4fa8],
    ['wall_frame', -14.22, 1.85, 6.5, Math.PI / 2, 0xc85a32],
    ['wall_frame', 14.12, 1.85, -5.2, -Math.PI / 2, 0x239c80],
    ['wall_frame', 14.12, 1.85, 5.8, -Math.PI / 2, 0xd4a438],
    ['wall_frame', 0, 2.0, -22.22, 0, 0x7c4824],
    ['wall_frame', -5.5, 2.0, -22.22, 0, 0x1e4fa8],
    ['wall_frame', 5.5, 2.0, -22.22, 0, 0xc85a32],
    ['wall_frame', 0, 2.0, 22.22, Math.PI, 0x239c80],
  ];
  streetFrames._withY = true;
  placeProps(group, worldProps, streetFrames);

  const propSpawns = [
    new THREE.Vector3(-8, 0, 8),
    new THREE.Vector3(8, 0, -8),
    new THREE.Vector3(-12, 0, 2),
    new THREE.Vector3(12, 0, -1),
    new THREE.Vector3(0, 0, -11),
  ];

  const hunterSpawn = new THREE.Vector3(0, 0, 9.5);

  // Scatter 95+ additional randomized props every round so the street is packed & always fresh!
  const streetPool = [
    'mint_tea_table', 'cafe_stool', 'cafe_chair', 'terracotta_pot',
    'olive_plant', 'orange_crate', 'vintage_scooter', 'straw_basket',
    'brass_lantern', 'wooden_barrel', 'rolled_rug', 'spice_sack',
    'amphora_jar', 'floor_cushion', 'soda_crate', 'baguette_basket',
    'karantika_tray', 'gas_cylinder', 'traffic_cone', 'trash_bin',
    'paint_bucket', 'fire_extinguisher', 'toolbox', 'umbrella_stand',
    'cake_stand', 'coffee_machine', 'toy_football', 'desk_fan',
  ];
  const streetColors = [0x1e4fa8, 0xc85a32, 0x239c80, 0xe0a526, 0xc4683f, 0xa8362a, 0xd89b1c, 0x1e5cb3];
  scatterRandomProps(
    group,
    worldProps,
    colliders,
    21.0,
    [...propSpawns, hunterSpawn],
    streetPool,
    streetColors,
    95,
    seed
  );

  scene.add(group);

  return {
    group,
    colliders,
    worldProps,
    propSpawns,
    hunterSpawn,
    bounds: 21.4,
  };
}
