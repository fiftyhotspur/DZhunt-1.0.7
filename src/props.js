import * as THREE from 'three';

const matCache = new Map();
const textureLoader = new THREE.TextureLoader();
const avatarTextureCache = new Map();

function mat(color, roughness = 0.72, metalness = 0.05) {
  const key = `${color}_${roughness}_${metalness}`;
  if (!matCache.has(key)) {
    matCache.set(
      key,
      new THREE.MeshStandardMaterial({ color, roughness, metalness })
    );
  }
  return matCache.get(key);
}

function addShadows(obj) {
  obj.traverse((child) => {
    if (child.isMesh) {
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });
  return obj;
}

export const PROP_DEFS = {
  mint_tea_table: {
    id: 'mint_tea_table',
    label: 'Mint Tea Table',
    radius: 0.62,
    height: 0.92,
  },
  cafe_stool: {
    id: 'cafe_stool',
    label: 'Café Stool',
    radius: 0.32,
    height: 0.56,
  },
  terracotta_pot: {
    id: 'terracotta_pot',
    label: 'Terracotta Pot',
    radius: 0.36,
    height: 0.85,
  },
  olive_plant: {
    id: 'olive_plant',
    label: 'Potted Olive',
    radius: 0.42,
    height: 1.55,
  },
  orange_crate: {
    id: 'orange_crate',
    label: 'Orange Crate',
    radius: 0.48,
    height: 0.62,
  },
  vintage_scooter: {
    id: 'vintage_scooter',
    label: 'Vintage Scooter',
    radius: 0.82,
    height: 1.25,
  },
  straw_basket: {
    id: 'straw_basket',
    label: 'Woven Basket',
    radius: 0.34,
    height: 0.52,
  },
  brass_lantern: {
    id: 'brass_lantern',
    label: 'Brass Lantern',
    radius: 0.25,
    height: 0.72,
  },
  wooden_barrel: {
    id: 'wooden_barrel',
    label: 'Market Barrel',
    radius: 0.42,
    height: 0.96,
  },
  rolled_rug: {
    id: 'rolled_rug',
    label: 'Rolled Rug',
    radius: 0.24,
    height: 1.15,
  },
  spice_sack: {
    id: 'spice_sack',
    label: 'Spice Sack',
    radius: 0.36,
    height: 0.62,
  },
  amphora_jar: {
    id: 'amphora_jar',
    label: 'Clay Amphora',
    radius: 0.34,
    height: 1.05,
  },
  cafe_chair: {
    id: 'cafe_chair',
    label: 'Café Chair',
    radius: 0.36,
    height: 0.92,
  },
  floor_cushion: {
    id: 'floor_cushion',
    label: 'Floor Cushion',
    radius: 0.42,
    height: 0.28,
  },
  karantika_tray: {
    id: 'karantika_tray',
    label: 'Karantika Tray',
    radius: 0.56,
    height: 0.28,
  },
  soda_crate: {
    id: 'soda_crate',
    label: 'Soda Crate',
    radius: 0.42,
    height: 0.48,
  },
  baguette_basket: {
    id: 'baguette_basket',
    label: 'Baguette Basket',
    radius: 0.36,
    height: 0.85,
  },
  condiment_set: {
    id: 'condiment_set',
    label: 'Harissa & Cumin',
    radius: 0.24,
    height: 0.36,
  },
  gas_cylinder: {
    id: 'gas_cylinder',
    label: 'Gas Cylinder',
    radius: 0.28,
    height: 0.78,
  },
  shopping_cart: {
    id: 'shopping_cart',
    label: 'Shopping Cart',
    radius: 0.56,
    height: 0.96,
  },
  shopping_basket: {
    id: 'shopping_basket',
    label: 'Shopping Basket',
    radius: 0.32,
    height: 0.38,
  },
  water_pack: {
    id: 'water_pack',
    label: 'Water Pack',
    radius: 0.42,
    height: 0.42,
  },
  cardboard_box: {
    id: 'cardboard_box',
    label: 'Cardboard Box',
    radius: 0.42,
    height: 0.62,
  },
  cereal_box: {
    id: 'cereal_box',
    label: 'Snack Box',
    radius: 0.24,
    height: 0.46,
  },
  wet_floor_sign: {
    id: 'wet_floor_sign',
    label: 'Wet Floor Sign',
    radius: 0.28,
    height: 0.66,
  },
  wall_frame: {
    id: 'wall_frame',
    label: 'Wall Frame',
    radius: 0.24,
    height: 1.15,
  },
  newspaper_stack: {
    id: 'newspaper_stack',
    label: 'Newspaper Stack',
    radius: 0.34,
    height: 0.42,
  },
  magazine_rack: {
    id: 'magazine_rack',
    label: 'Magazine Rack',
    radius: 0.4,
    height: 1.05,
  },
  display_box: {
    id: 'display_box',
    label: 'Candy Display Box',
    radius: 0.28,
    height: 0.36,
  },
  traffic_cone: {
    id: 'traffic_cone',
    label: 'Traffic Cone',
    radius: 0.26,
    height: 0.68,
  },
  trash_bin: {
    id: 'trash_bin',
    label: 'Trash Bin',
    radius: 0.32,
    height: 0.78,
  },
  paint_bucket: {
    id: 'paint_bucket',
    label: 'Paint Bucket',
    radius: 0.24,
    height: 0.38,
  },
  fire_extinguisher: {
    id: 'fire_extinguisher',
    label: 'Fire Extinguisher',
    radius: 0.2,
    height: 0.72,
  },
  toolbox: {
    id: 'toolbox',
    label: 'Toolbox',
    radius: 0.34,
    height: 0.32,
  },
  umbrella_stand: {
    id: 'umbrella_stand',
    label: 'Folded Umbrella',
    radius: 0.22,
    height: 1.15,
  },
  cake_stand: {
    id: 'cake_stand',
    label: 'Pastry Dome',
    radius: 0.3,
    height: 0.42,
  },
  coffee_machine: {
    id: 'coffee_machine',
    label: 'Espresso Machine',
    radius: 0.34,
    height: 0.56,
  },
  toy_football: {
    id: 'toy_football',
    label: 'Football',
    radius: 0.2,
    height: 0.4,
  },
  desk_fan: {
    id: 'desk_fan',
    label: 'Desk Fan',
    radius: 0.26,
    height: 0.58,
  },
  gaming_monitor: {
    id: 'gaming_monitor',
    label: 'Gaming Monitor',
    radius: 0.34,
    height: 0.56,
  },
  pc_tower: {
    id: 'pc_tower',
    label: 'Gaming PC Tower',
    radius: 0.26,
    height: 0.62,
  },
  gaming_chair: {
    id: 'gaming_chair',
    label: 'Gaming Chair',
    radius: 0.38,
    height: 1.12,
  },
  energy_can: {
    id: 'energy_can',
    label: 'Energy Drink',
    radius: 0.14,
    height: 0.32,
  },
  pool_cue: {
    id: 'pool_cue',
    label: 'Pool Cue',
    radius: 0.14,
    height: 1.32,
  },
  chalk_cube: {
    id: 'chalk_cube',
    label: 'Pool Chalk',
    radius: 0.14,
    height: 0.18,
  },
  ball_triangle: {
    id: 'ball_triangle',
    label: 'Pool Ball Rack',
    radius: 0.34,
    height: 0.22,
  },
  bar_stool: {
    id: 'bar_stool',
    label: 'Bar Stool',
    radius: 0.3,
    height: 0.86,
  },
  gamepad: {
    id: 'gamepad',
    label: 'Controller',
    radius: 0.22,
    height: 0.16,
  },
  arcade_cabinet: {
    id: 'arcade_cabinet',
    label: 'Arcade Machine',
    radius: 0.44,
    height: 1.56,
  },
  beanbag_chair: {
    id: 'beanbag_chair',
    label: 'Beanbag Chair',
    radius: 0.46,
    height: 0.56,
  },
  headset_stand: {
    id: 'headset_stand',
    label: 'Gaming Headset',
    radius: 0.2,
    height: 0.44,
  },
  barber_chair: {
    id: 'barber_chair',
    label: 'Barber Chair',
    radius: 0.42,
    height: 1.15,
  },
  barber_pole: {
    id: 'barber_pole',
    label: 'Barber Pole',
    radius: 0.22,
    height: 1.25,
  },
  hair_dryer: {
    id: 'hair_dryer',
    label: 'Hair Dryer',
    radius: 0.2,
    height: 0.34,
  },
  spray_bottle: {
    id: 'spray_bottle',
    label: 'Spray Bottle',
    radius: 0.14,
    height: 0.36,
  },
  tree_stump: {
    id: 'tree_stump',
    label: 'Tree Stump',
    radius: 0.42,
    height: 0.52,
  },
  mushroom_cluster: {
    id: 'mushroom_cluster',
    label: 'Mushrooms',
    radius: 0.28,
    height: 0.38,
  },
  camping_tent: {
    id: 'camping_tent',
    label: 'Camping Tent',
    radius: 0.72,
    height: 1.05,
  },
  rock_boulder: {
    id: 'rock_boulder',
    label: 'Forest Rock',
    radius: 0.46,
    height: 0.62,
  },
  lily_pad: {
    id: 'lily_pad',
    label: 'Lily Pad',
    radius: 0.42,
    height: 0.16,
  },
  swamp_frog: {
    id: 'swamp_frog',
    label: 'Swamp Frog',
    radius: 0.24,
    height: 0.3,
  },
  reed_bundle: {
    id: 'reed_bundle',
    label: 'Swamp Reeds',
    radius: 0.26,
    height: 1.08,
  },
  swamp_lantern: {
    id: 'swamp_lantern',
    label: 'Swamp Lantern',
    radius: 0.24,
    height: 0.85,
  },
};

export function createPropMesh(type, variantColor = null) {
  const g = new THREE.Group();
  g.userData.propType = type;

  switch (type) {
    case 'mint_tea_table': {
      // Ornate round brass/wood café table with silver teapot & mint tea glasses
      const base = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.28, 0.08, 12),
        mat(0x2a2420, 0.45, 0.65)
      );
      base.position.y = 0.04;
      const stem = new THREE.Mesh(
        new THREE.CylinderGeometry(0.06, 0.08, 0.64, 10),
        mat(0x2f2824, 0.4, 0.7)
      );
      stem.position.y = 0.36;
      const top = new THREE.Mesh(
        new THREE.CylinderGeometry(0.58, 0.54, 0.06, 18),
        mat(variantColor ?? 0xd7a84b, 0.35, 0.6)
      );
      top.position.y = 0.68;
      // Silver tray
      const tray = new THREE.Mesh(
        new THREE.CylinderGeometry(0.28, 0.26, 0.025, 16),
        mat(0xdce2e8, 0.25, 0.85)
      );
      tray.position.y = 0.72;
      // Teapot (berrad)
      const potBody = new THREE.Mesh(
        new THREE.SphereGeometry(0.09, 12, 10),
        mat(0xe3e8ee, 0.2, 0.9)
      );
      potBody.scale.set(1, 1.18, 1);
      potBody.position.set(-0.04, 0.82, 0);
      const potLid = new THREE.Mesh(
        new THREE.ConeGeometry(0.06, 0.09, 10),
        mat(0xe3e8ee, 0.2, 0.9)
      );
      potLid.position.set(-0.04, 0.94, 0);
      const spout = new THREE.Mesh(
        new THREE.CylinderGeometry(0.015, 0.028, 0.14, 8),
        mat(0xe3e8ee, 0.2, 0.9)
      );
      spout.rotation.z = -0.7;
      spout.position.set(0.07, 0.85, 0);
      // 2 mint tea glasses
      for (let i = 0; i < 2; i++) {
        const glass = new THREE.Mesh(
          new THREE.CylinderGeometry(0.032, 0.028, 0.09, 10),
          new THREE.MeshStandardMaterial({
            color: 0x62b886,
            transparent: true,
            opacity: 0.78,
            roughness: 0.15,
            metalness: 0.1,
          })
        );
        glass.position.set(0.14, 0.77, i === 0 ? -0.09 : 0.09);
        g.add(glass);
      }
      g.add(base, stem, top, tray, potBody, potLid, spout);
      break;
    }

    case 'cafe_stool': {
      const seatColor = variantColor ?? 0x2266a8;
      const seat = new THREE.Mesh(
        new THREE.BoxGeometry(0.46, 0.07, 0.46),
        mat(seatColor, 0.6, 0.1)
      );
      seat.position.y = 0.5;
      g.add(seat);
      const legOffsets = [
        [-0.17, -0.17],
        [0.17, -0.17],
        [-0.17, 0.17],
        [0.17, 0.17],
      ];
      for (const [lx, lz] of legOffsets) {
        const leg = new THREE.Mesh(
          new THREE.CylinderGeometry(0.03, 0.025, 0.5, 8),
          mat(0x8e5d34, 0.78)
        );
        leg.position.set(lx, 0.25, lz);
        g.add(leg);
      }
      const rail1 = new THREE.Mesh(
        new THREE.BoxGeometry(0.36, 0.03, 0.03),
        mat(0x8e5d34, 0.78)
      );
      rail1.position.set(0, 0.18, 0.17);
      const rail2 = rail1.clone();
      rail2.position.z = -0.17;
      g.add(rail1, rail2);
      break;
    }

    case 'terracotta_pot': {
      const pot = new THREE.Mesh(
        new THREE.CylinderGeometry(0.28, 0.18, 0.58, 14),
        mat(variantColor ?? 0xc8643c, 0.88)
      );
      pot.position.y = 0.29;
      const rim = new THREE.Mesh(
        new THREE.TorusGeometry(0.28, 0.045, 8, 18),
        mat(variantColor ?? 0xb85630, 0.85)
      );
      rim.rotation.x = Math.PI / 2;
      rim.position.y = 0.58;
      const soil = new THREE.Mesh(
        new THREE.CylinderGeometry(0.24, 0.24, 0.04, 12),
        mat(0x4c3525, 0.95)
      );
      soil.position.y = 0.56;
      // Cute cactus / agave tuft
      for (let i = 0; i < 5; i++) {
        const leaf = new THREE.Mesh(
          new THREE.ConeGeometry(0.07, 0.34, 6),
          mat(0x4d8c4d, 0.7)
        );
        const angle = (i / 5) * Math.PI * 2;
        leaf.position.set(Math.cos(angle) * 0.07, 0.72, Math.sin(angle) * 0.07);
        leaf.rotation.z = -Math.cos(angle) * 0.35;
        leaf.rotation.x = Math.sin(angle) * 0.35;
        g.add(leaf);
      }
      g.add(pot, rim, soil);
      break;
    }

    case 'olive_plant': {
      const pot = new THREE.Mesh(
        new THREE.CylinderGeometry(0.32, 0.22, 0.52, 14),
        mat(0x1f599e, 0.55)
      );
      pot.position.y = 0.26;
      const rim = new THREE.Mesh(
        new THREE.TorusGeometry(0.32, 0.04, 8, 16),
        mat(0x184780, 0.5)
      );
      rim.rotation.x = Math.PI / 2;
      rim.position.y = 0.52;
      const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.045, 0.07, 0.72, 8),
        mat(0x6e5138, 0.92)
      );
      trunk.position.y = 0.82;
      const foliageColors = [0x4c7e47, 0x5c9154, 0x3f6e3b];
      const puffs = [
        [0, 1.28, 0, 0.34],
        [0.18, 1.18, 0.14, 0.24],
        [-0.2, 1.2, -0.1, 0.25],
        [0.08, 1.44, -0.12, 0.22],
      ];
      puffs.forEach(([x, y, z, r], i) => {
        const puff = new THREE.Mesh(
          new THREE.DodecahedronGeometry(r, 1),
          mat(foliageColors[i % foliageColors.length], 0.82)
        );
        puff.position.set(x, y, z);
        g.add(puff);
      });
      g.add(pot, rim, trunk);
      break;
    }

    case 'orange_crate': {
      const wood = new THREE.Mesh(
        new THREE.BoxGeometry(0.84, 0.46, 0.58),
        mat(0xb8844c, 0.86)
      );
      wood.position.y = 0.23;
      const band = new THREE.Mesh(
        new THREE.BoxGeometry(0.88, 0.08, 0.62),
        mat(0x8e5f30, 0.85)
      );
      band.position.y = 0.42;
      g.add(wood, band);
      // Oranges stacked inside
      for (let ix = -1; ix <= 1; ix++) {
        for (let iz = -1; iz <= 1; iz++) {
          const orange = new THREE.Mesh(
            new THREE.SphereGeometry(0.095, 10, 8),
            mat(ix === 0 && iz === 0 ? 0xf2a52a : 0xe87b1e, 0.55)
          );
          orange.position.set(
            ix * 0.22,
            0.5 + ((ix + iz) & 1) * 0.03,
            iz * 0.16
          );
          g.add(orange);
        }
      }
      break;
    }

    case 'vintage_scooter': {
      const bodyColor = variantColor ?? 0x2a9c82;
      // Wheels
      const wheelGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.11, 14);
      const frontWheel = new THREE.Mesh(wheelGeo, mat(0x1f1f1f, 0.9));
      frontWheel.rotation.z = Math.PI / 2;
      frontWheel.position.set(0, 0.24, 0.58);
      const backWheel = frontWheel.clone();
      backWheel.position.z = -0.56;
      // Floor deck
      const deck = new THREE.Mesh(
        new THREE.BoxGeometry(0.42, 0.12, 0.96),
        mat(bodyColor, 0.35, 0.25)
      );
      deck.position.set(0, 0.32, 0);
      // Rear rounded chassis
      const rear = new THREE.Mesh(
        new THREE.BoxGeometry(0.54, 0.44, 0.62),
        mat(bodyColor, 0.32, 0.25)
      );
      rear.position.set(0, 0.56, -0.42);
      // Seat
      const seat = new THREE.Mesh(
        new THREE.BoxGeometry(0.36, 0.12, 0.48),
        mat(0x6e3d21, 0.8)
      );
      seat.position.set(0, 0.83, -0.32);
      // Front leg shield
      const shield = new THREE.Mesh(
        new THREE.BoxGeometry(0.48, 0.68, 0.16),
        mat(bodyColor, 0.32, 0.25)
      );
      shield.position.set(0, 0.66, 0.46);
      shield.rotation.x = -0.18;
      // Handlebar column & bars
      const column = new THREE.Mesh(
        new THREE.CylinderGeometry(0.045, 0.055, 0.32, 8),
        mat(bodyColor, 0.35, 0.3)
      );
      column.position.set(0, 1.05, 0.4);
      const bar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.032, 0.032, 0.72, 8),
        mat(0xdce2e8, 0.25, 0.85)
      );
      bar.rotation.z = Math.PI / 2;
      bar.position.set(0, 1.18, 0.4);
      // Headlight
      const light = new THREE.Mesh(
        new THREE.CylinderGeometry(0.09, 0.09, 0.08, 12),
        new THREE.MeshStandardMaterial({
          color: 0xfff3c4,
          emissive: 0xffd770,
          emissiveIntensity: 0.45,
        })
      );
      light.rotation.x = Math.PI / 2;
      light.position.set(0, 1.16, 0.5);
      g.add(frontWheel, backWheel, deck, rear, seat, shield, column, bar, light);
      break;
    }

    case 'straw_basket': {
      const basket = new THREE.Mesh(
        new THREE.CylinderGeometry(0.29, 0.21, 0.44, 14),
        mat(0xd8b16a, 0.92)
      );
      basket.position.y = 0.22;
      const band = new THREE.Mesh(
        new THREE.CylinderGeometry(0.275, 0.26, 0.08, 14),
        mat(variantColor ?? 0xc84f32, 0.8)
      );
      band.position.y = 0.34;
      const handle = new THREE.Mesh(
        new THREE.TorusGeometry(0.22, 0.025, 6, 14, Math.PI),
        mat(0xb88f4c, 0.9)
      );
      handle.position.y = 0.43;
      g.add(basket, band, handle);
      break;
    }

    case 'brass_lantern': {
      const base = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.22, 0.08, 8),
        mat(0xb58632, 0.35, 0.78)
      );
      base.position.y = 0.04;
      const glass = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.14, 0.42, 6),
        new THREE.MeshStandardMaterial({
          color: 0xffdfa0,
          emissive: 0xffa833,
          emissiveIntensity: 0.75,
          transparent: true,
          opacity: 0.86,
        })
      );
      glass.position.y = 0.29;
      const cap = new THREE.Mesh(
        new THREE.ConeGeometry(0.2, 0.24, 6),
        mat(0xb58632, 0.35, 0.78)
      );
      cap.position.y = 0.62;
      g.add(base, glass, cap);
      break;
    }

    case 'wooden_barrel': {
      const body = new THREE.Mesh(
        new THREE.CylinderGeometry(0.36, 0.32, 0.92, 14),
        mat(0x8a5832, 0.86)
      );
      body.position.y = 0.46;
      const hoop1 = new THREE.Mesh(
        new THREE.TorusGeometry(0.355, 0.022, 6, 16),
        mat(0x2d2926, 0.45, 0.75)
      );
      hoop1.rotation.x = Math.PI / 2;
      hoop1.position.y = 0.72;
      const hoop2 = hoop1.clone();
      hoop2.scale.set(0.95, 0.95, 0.95);
      hoop2.position.y = 0.22;
      g.add(body, hoop1, hoop2);
      break;
    }

    case 'rolled_rug': {
      const roll = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.19, 1.12, 12),
        mat(variantColor ?? 0xa8362a, 0.9)
      );
      roll.position.y = 0.56;
      const stripe1 = new THREE.Mesh(
        new THREE.CylinderGeometry(0.186, 0.186, 0.12, 12),
        mat(0xe4b243, 0.86)
      );
      stripe1.position.y = 0.82;
      const stripe2 = stripe1.clone();
      stripe2.position.y = 0.3;
      g.add(roll, stripe1, stripe2);
      break;
    }

    case 'spice_sack': {
      const sack = new THREE.Mesh(
        new THREE.CylinderGeometry(0.24, 0.32, 0.46, 12),
        mat(0xd3b282, 0.94)
      );
      sack.position.y = 0.23;
      const rim = new THREE.Mesh(
        new THREE.TorusGeometry(0.24, 0.045, 7, 14),
        mat(0xc4a06c, 0.94)
      );
      rim.rotation.x = Math.PI / 2;
      rim.position.y = 0.46;
      const spice = new THREE.Mesh(
        new THREE.ConeGeometry(0.22, 0.22, 12),
        mat(variantColor ?? 0xd89b1c, 0.88)
      );
      spice.position.y = 0.52;
      g.add(sack, rim, spice);
      break;
    }

    case 'amphora_jar': {
      const clayColor = variantColor ?? 0xc4683f;
      const base = new THREE.Mesh(
        new THREE.SphereGeometry(0.32, 14, 12),
        mat(clayColor, 0.86)
      );
      base.scale.set(0.95, 1.3, 0.95);
      base.position.y = 0.42;
      const neck = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.16, 0.34, 12),
        mat(clayColor, 0.84)
      );
      neck.position.y = 0.84;
      const lip = new THREE.Mesh(
        new THREE.TorusGeometry(0.13, 0.03, 7, 14),
        mat(clayColor, 0.8)
      );
      lip.rotation.x = Math.PI / 2;
      lip.position.y = 1.0;
      const h1 = new THREE.Mesh(
        new THREE.TorusGeometry(0.11, 0.022, 6, 12, Math.PI),
        mat(clayColor, 0.82)
      );
      h1.position.set(0.22, 0.68, 0);
      h1.rotation.z = -Math.PI / 2;
      const h2 = h1.clone();
      h2.position.x = -0.22;
      h2.rotation.z = Math.PI / 2;
      g.add(base, neck, lip, h1, h2);
      break;
    }

    case 'cafe_chair': {
      const paint = variantColor ?? 0x1e56a8;
      const seat = new THREE.Mesh(
        new THREE.BoxGeometry(0.46, 0.06, 0.46),
        mat(0xd8b47c, 0.8)
      );
      seat.position.y = 0.45;
      g.add(seat);
      const legOffsets = [
        [-0.18, -0.18],
        [0.18, -0.18],
        [-0.18, 0.18],
        [0.18, 0.18],
      ];
      for (const [lx, lz] of legOffsets) {
        const leg = new THREE.Mesh(
          new THREE.CylinderGeometry(0.028, 0.024, 0.45, 8),
          mat(paint, 0.55, 0.15)
        );
        leg.position.set(lx, 0.225, lz);
        g.add(leg);
      }
      const postL = new THREE.Mesh(
        new THREE.CylinderGeometry(0.028, 0.028, 0.48, 8),
        mat(paint, 0.55, 0.15)
      );
      postL.position.set(-0.18, 0.7, -0.18);
      const postR = postL.clone();
      postR.position.x = 0.18;
      const back = new THREE.Mesh(
        new THREE.BoxGeometry(0.42, 0.16, 0.05),
        mat(paint, 0.55, 0.15)
      );
      back.position.set(0, 0.82, -0.18);
      g.add(postL, postR, back);
      break;
    }

    case 'floor_cushion': {
      const c = new THREE.Mesh(
        new THREE.BoxGeometry(0.76, 0.24, 0.76),
        mat(variantColor ?? 0xb83c32, 0.9)
      );
      c.position.y = 0.12;
      const trim = new THREE.Mesh(
        new THREE.BoxGeometry(0.78, 0.05, 0.78),
        mat(0xe4b243, 0.82)
      );
      trim.position.y = 0.12;
      g.add(c, trim);
      break;
    }

    case 'karantika_tray': {
      // Round aluminum baking pan with golden-brown karantika crust!
      const pan = new THREE.Mesh(
        new THREE.CylinderGeometry(0.52, 0.48, 0.12, 20),
        mat(0xcad1d8, 0.25, 0.86)
      );
      pan.position.y = 0.06;
      const filling = new THREE.Mesh(
        new THREE.CylinderGeometry(0.47, 0.47, 0.09, 20),
        mat(0xe8be54, 0.72)
      );
      filling.position.y = 0.12;
      // Golden blistered crust patch
      const crust = new THREE.Mesh(
        new THREE.CylinderGeometry(0.32, 0.36, 0.03, 14),
        mat(0xb86d24, 0.85)
      );
      crust.position.set(0.06, 0.17, -0.04);
      g.add(pan, filling, crust);
      break;
    }

    case 'soda_crate': {
      const crateColor = variantColor ?? 0xd83a2e;
      const body = new THREE.Mesh(
        new THREE.BoxGeometry(0.68, 0.32, 0.48),
        mat(crateColor, 0.55)
      );
      body.position.y = 0.16;
      g.add(body);
      const bottleColors = [0x2a9c4a, 0xd89b1c, 0x2a9c4a];
      for (let ix = -1; ix <= 1; ix++) {
        for (let iz = -1; iz <= 1; iz += 2) {
          const b = new THREE.Mesh(
            new THREE.CylinderGeometry(0.055, 0.06, 0.28, 8),
            mat(bottleColors[ix + 1], 0.28, 0.1)
          );
          b.position.set(ix * 0.18, 0.36, iz * 0.11);
          g.add(b);
        }
      }
      break;
    }

    case 'baguette_basket': {
      const basket = new THREE.Mesh(
        new THREE.CylinderGeometry(0.3, 0.22, 0.48, 12),
        mat(0xcfa563, 0.9)
      );
      basket.position.y = 0.24;
      g.add(basket);
      for (let i = 0; i < 4; i++) {
        const bread = new THREE.Mesh(
          new THREE.CapsuleGeometry(0.065, 0.54, 4, 8),
          mat(0xd79a44, 0.82)
        );
        bread.position.set((i - 1.5) * 0.09, 0.56, (i % 2 ? 0.07 : -0.07));
        bread.rotation.z = (i - 1.5) * 0.12;
        bread.rotation.x = i % 2 ? 0.08 : -0.08;
        g.add(bread);
      }
      break;
    }

    case 'condiment_set': {
      const tray = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.2, 0.04, 12),
        mat(0xd0d6dc, 0.3, 0.8)
      );
      tray.position.y = 0.02;
      const harissa = new THREE.Mesh(
        new THREE.CylinderGeometry(0.065, 0.065, 0.22, 10),
        mat(0xd42c24, 0.35)
      );
      harissa.position.set(-0.07, 0.15, 0);
      const cumin = new THREE.Mesh(
        new THREE.CylinderGeometry(0.055, 0.055, 0.18, 10),
        mat(0xb88628, 0.5)
      );
      cumin.position.set(0.08, 0.13, 0.04);
      const cap = new THREE.Mesh(
        new THREE.CylinderGeometry(0.05, 0.05, 0.04, 10),
        mat(0xe0e4e8, 0.3, 0.8)
      );
      cap.position.set(0.08, 0.24, 0.04);
      g.add(tray, harissa, cumin, cap);
      break;
    }

    case 'gas_cylinder': {
      const tankColor = variantColor ?? 0x1e5cb3;
      const body = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.22, 0.56, 14),
        mat(tankColor, 0.45, 0.35)
      );
      body.position.y = 0.28;
      const dome = new THREE.Mesh(
        new THREE.SphereGeometry(0.22, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2),
        mat(tankColor, 0.45, 0.35)
      );
      dome.position.y = 0.56;
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.11, 0.024, 7, 14),
        mat(0xd8dfe6, 0.3, 0.8)
      );
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.72;
      const valve = new THREE.Mesh(
        new THREE.CylinderGeometry(0.035, 0.045, 0.09, 8),
        mat(0xd4a438, 0.3, 0.85)
      );
      valve.position.y = 0.76;
      g.add(body, dome, ring, valve);
      break;
    }

    case 'shopping_cart': {
      const metal = mat(0xb8c0c8, 0.28, 0.86);
      const wheelGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.05, 10);
      [
        [-0.26, -0.34],
        [0.26, -0.34],
        [-0.26, 0.34],
        [0.26, 0.34],
      ].forEach(([wx, wz]) => {
        const w = new THREE.Mesh(wheelGeo, mat(0x282828, 0.85));
        w.rotation.z = Math.PI / 2;
        w.position.set(wx, 0.08, wz);
        g.add(w);
      });
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.05, 0.78), metal);
      base.position.y = 0.2;
      const basket = new THREE.Mesh(
        new THREE.BoxGeometry(0.58, 0.42, 0.76),
        new THREE.MeshStandardMaterial({
          color: 0xc2cbd4,
          roughness: 0.3,
          metalness: 0.78,
          transparent: true,
          opacity: 0.78,
        })
      );
      basket.position.set(0, 0.62, 0);
      const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.62, 8), mat(variantColor ?? 0xd4382c, 0.45));
      handle.rotation.z = Math.PI / 2;
      handle.position.set(0, 0.9, -0.4);
      const postL = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.68, 6), metal);
      postL.position.set(-0.27, 0.56, -0.36);
      const postR = postL.clone();
      postR.position.x = 0.27;
      g.add(base, basket, handle, postL, postR);
      break;
    }

    case 'shopping_basket': {
      const bColor = variantColor ?? 0xd4382c;
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.28, 0.38), mat(bColor, 0.5));
      body.position.y = 0.14;
      const inner = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.04, 0.3), mat(0x282828, 0.8));
      inner.position.y = 0.27;
      const h1 = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.035, 0.035), mat(0x2b2b2b, 0.6));
      h1.position.set(0, 0.34, 0.09);
      const h2 = h1.clone();
      h2.position.z = -0.09;
      g.add(body, inner, h1, h2);
      break;
    }

    case 'water_pack': {
      // 6-pack of blue Algerian bottled water!
      const wrap = new THREE.Mesh(
        new THREE.BoxGeometry(0.68, 0.36, 0.46),
        new THREE.MeshStandardMaterial({
          color: 0x7fd2f2,
          transparent: true,
          opacity: 0.45,
          roughness: 0.18,
        })
      );
      wrap.position.y = 0.18;
      g.add(wrap);
      for (let ix = -1; ix <= 1; ix++) {
        for (let iz = -0.5; iz <= 0.5; iz += 1) {
          const bottle = new THREE.Mesh(
            new THREE.CylinderGeometry(0.088, 0.09, 0.34, 10),
            mat(0x64b8e6, 0.22, 0.1)
          );
          bottle.position.set(ix * 0.21, 0.17, iz * 0.2);
          const cap = new THREE.Mesh(
            new THREE.CylinderGeometry(0.032, 0.032, 0.04, 8),
            mat(0x1856a8, 0.4)
          );
          cap.position.set(ix * 0.21, 0.36, iz * 0.2);
          g.add(bottle, cap);
        }
      }
      break;
    }

    case 'cardboard_box': {
      const boxColor = variantColor ?? 0xc49560;
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.56, 0.58), mat(boxColor, 0.92));
      box.position.y = 0.28;
      const tape = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.02, 0.59), mat(0xd8c298, 0.72));
      tape.position.y = 0.565;
      const label = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.14, 0.02), mat(0xfbf5e8, 0.8));
      label.position.set(0.12, 0.34, 0.295);
      g.add(box, tape, label);
      break;
    }

    case 'cereal_box': {
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.44, 0.12), mat(variantColor ?? 0xe0a526, 0.68));
      box.position.y = 0.22;
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.12, 0.126), mat(0xfbf5e8, 0.7));
      stripe.position.y = 0.28;
      g.add(box, stripe);
      break;
    }

    case 'wet_floor_sign': {
      const yellow = mat(0xf2c224, 0.42);
      const p1 = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.64, 0.04), yellow);
      p1.position.set(0, 0.31, 0.11);
      p1.rotation.x = -0.24;
      const p2 = p1.clone();
      p2.position.z = -0.11;
      p2.rotation.x = 0.24;
      const warn = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.18, 0.045), mat(0x221c18, 0.6));
      warn.position.set(0, 0.34, 0.125);
      warn.rotation.x = -0.24;
      warn.rotation.z = Math.PI / 4;
      g.add(p1, p2, warn);
      break;
    }

    case 'wall_frame': {
      const frameColor = variantColor ?? 0x7c4824;
      // Outer wooden / painted frame border
      const outer = new THREE.Mesh(
        new THREE.BoxGeometry(0.92, 1.12, 0.09),
        mat(frameColor, 0.55, 0.18)
      );
      outer.position.y = 0.56;
      // Cream mat board
      const backing = new THREE.Mesh(
        new THREE.BoxGeometry(0.76, 0.96, 0.1),
        mat(0xfaf3e3, 0.8)
      );
      backing.position.y = 0.56;
      // Vibrant painted canvas art inside (procedural Mediterranean motif)
      const artCanvas = document.createElement('canvas');
      artCanvas.width = 128;
      artCanvas.height = 160;
      const actx = artCanvas.getContext('2d');
      const palettes = [
        ['#2a7ab0', '#f4c65d', '#c85a32'],
        ['#239c80', '#fbf5e8', '#1e4fa8'],
        ['#c85a32', '#f7e0a8', '#2c5a56'],
        ['#6b4c9a', '#f2b724', '#fbf5e8'],
      ];
      const pal = palettes[Math.abs(frameColor) % palettes.length];
      actx.fillStyle = pal[0];
      actx.fillRect(0, 0, 128, 160);
      // Warm sun disc
      actx.fillStyle = pal[1];
      actx.beginPath();
      actx.arc(64, 54, 28, 0, Math.PI * 2);
      actx.fill();
      // Stylized arch / rolling dune hills
      actx.fillStyle = pal[2];
      actx.beginPath();
      actx.moveTo(0, 160);
      actx.lineTo(0, 108);
      actx.quadraticCurveTo(64, 72, 128, 114);
      actx.lineTo(128, 160);
      actx.closePath();
      actx.fill();
      const artTex = new THREE.CanvasTexture(artCanvas);
      artTex.colorSpace = THREE.SRGBColorSpace;
      const artPlane = new THREE.Mesh(
        new THREE.PlaneGeometry(0.64, 0.84),
        new THREE.MeshStandardMaterial({ map: artTex, roughness: 0.72 })
      );
      artPlane.position.set(0, 0.56, 0.056);
      const artBack = artPlane.clone();
      artBack.rotation.y = Math.PI;
      artBack.position.z = -0.056;
      g.add(outer, backing, artPlane, artBack);
      break;
    }

    case 'newspaper_stack': {
      for (let i = 0; i < 4; i++) {
        const paper = new THREE.Mesh(
          new THREE.BoxGeometry(0.48, 0.085, 0.36),
          mat(i % 2 === 0 ? 0xf2ecdd : 0xe4dcc6, 0.92)
        );
        paper.position.set((i % 2 === 0 ? 0.01 : -0.01), 0.045 + i * 0.085, 0);
        paper.rotation.y = (i - 1.5) * 0.08;
        g.add(paper);
      }
      const twine = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.35, 0.025), mat(0xa87c4f, 0.88));
      twine.position.y = 0.175;
      g.add(twine);
      break;
    }

    case 'magazine_rack': {
      const stand = new THREE.Mesh(
        new THREE.BoxGeometry(0.68, 0.98, 0.36),
        mat(variantColor ?? 0x3b4844, 0.55, 0.35)
      );
      stand.position.y = 0.49;
      g.add(stand);
      const colors = [0xd84632, 0x1e56a8, 0xe4a826, 0x239c80, 0x8f4ea8];
      for (let row = 0; row < 2; row++) {
        for (let col = 0; col < 3; col++) {
          const mag = new THREE.Mesh(
            new THREE.BoxGeometry(0.18, 0.28, 0.05),
            mat(colors[(row * 3 + col) % colors.length], 0.52)
          );
          mag.position.set(-0.2 + col * 0.2, 0.34 + row * 0.38, 0.19);
          mag.rotation.x = -0.15;
          g.add(mag);
        }
      }
      break;
    }

    case 'display_box': {
      const box = new THREE.Mesh(
        new THREE.BoxGeometry(0.42, 0.26, 0.34),
        mat(variantColor ?? 0xc83e26, 0.6)
      );
      box.position.y = 0.13;
      const top = new THREE.Mesh(
        new THREE.BoxGeometry(0.36, 0.1, 0.28),
        mat(0xf4c842, 0.55)
      );
      top.position.y = 0.28;
      g.add(box, top);
      break;
    }

    case 'traffic_cone': {
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.06, 0.46), mat(0x282828, 0.85));
      base.position.y = 0.03;
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.62, 12), mat(0xf0641e, 0.55));
      cone.position.y = 0.36;
      const stripe = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.125, 0.12, 12), mat(0xfbfbfb, 0.5));
      stripe.position.y = 0.36;
      g.add(base, cone, stripe);
      break;
    }

    case 'trash_bin': {
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.24, 0.68, 12), mat(variantColor ?? 0x3b6e56, 0.55, 0.4));
      body.position.y = 0.34;
      const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.08, 12), mat(0x2a2e32, 0.5, 0.5));
      lid.position.y = 0.72;
      const handle = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.04, 0.04), mat(0xcad1d8, 0.35, 0.8));
      handle.position.y = 0.78;
      g.add(body, lid, handle);
      break;
    }

    case 'paint_bucket': {
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.18, 0.34, 12), mat(variantColor ?? 0x1e56a8, 0.45));
      body.position.y = 0.17;
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.02, 6, 14), mat(0xd8dfe6, 0.3, 0.8));
      rim.rotation.x = Math.PI / 2;
      rim.position.y = 0.34;
      const handle = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.015, 6, 14, Math.PI), mat(0xcad1d8, 0.3, 0.85));
      handle.position.y = 0.32;
      handle.rotation.x = 0.35;
      g.add(body, rim, handle);
      break;
    }

    case 'fire_extinguisher': {
      const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.54, 12), mat(0xd42c24, 0.35, 0.35));
      tank.position.y = 0.27;
      const dome = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat(0xd42c24, 0.35, 0.35));
      dome.position.y = 0.54;
      const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.03, 0.2, 8), mat(0x1f1f1f, 0.7));
      nozzle.rotation.z = -0.6;
      nozzle.position.set(0.1, 0.64, 0);
      g.add(tank, dome, nozzle);
      break;
    }

    case 'toolbox': {
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.26, 0.32), mat(variantColor ?? 0xc83a28, 0.48, 0.4));
      base.position.y = 0.13;
      const handle = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.04, 0.05), mat(0x282828, 0.7));
      handle.position.y = 0.3;
      const latch1 = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.08, 0.03), mat(0xd8dfe6, 0.3, 0.85));
      latch1.position.set(-0.16, 0.18, 0.165);
      const latch2 = latch1.clone();
      latch2.position.x = 0.16;
      g.add(base, handle, latch1, latch2);
      break;
    }

    case 'umbrella_stand': {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 0.24, 12), mat(0x3b3530, 0.6));
      base.position.y = 0.12;
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.05, 8), mat(0x8e5d34, 0.7));
      pole.position.y = 0.6;
      const canopy = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.68, 10), mat(variantColor ?? 0x1e56a8, 0.65));
      canopy.position.y = 0.72;
      g.add(base, pole, canopy);
      break;
    }

    case 'cake_stand': {
      const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.18, 0.08, 14), mat(0xf6f0e2, 0.35));
      plate.position.y = 0.04;
      const cake = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.14, 12), mat(0xd89b44, 0.75));
      cake.position.y = 0.14;
      const dome = new THREE.Mesh(
        new THREE.SphereGeometry(0.24, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2),
        new THREE.MeshStandardMaterial({ color: 0xe6f6ff, transparent: true, opacity: 0.45, roughness: 0.12 })
      );
      dome.position.y = 0.08;
      g.add(plate, cake, dome);
      break;
    }

    case 'coffee_machine': {
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.48, 0.4), mat(variantColor ?? 0x2c3036, 0.32, 0.7));
      body.position.y = 0.24;
      const top = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.06, 0.42), mat(0xd0d6dc, 0.25, 0.85));
      top.position.y = 0.5;
      const spout = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.12, 8), mat(0xd7a33d, 0.3, 0.85));
      spout.position.set(0, 0.22, 0.22);
      g.add(body, top, spout);
      break;
    }

    case 'toy_football': {
      const ball = new THREE.Mesh(new THREE.SphereGeometry(0.19, 14, 12), mat(0xfafafa, 0.5));
      ball.position.y = 0.19;
      const patch = new THREE.Mesh(new THREE.IcosahedronGeometry(0.194, 0), mat(0x1f1f1f, 0.55));
      patch.position.y = 0.19;
      patch.scale.setScalar(0.99);
      g.add(ball, patch);
      break;
    }

    case 'desk_fan': {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 0.06, 12), mat(variantColor ?? 0x239c80, 0.45));
      base.position.y = 0.03;
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.3, 8), mat(0xd8dfe6, 0.3, 0.8));
      stem.position.y = 0.18;
      const cage = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.022, 8, 16), mat(0xcad1d8, 0.3, 0.8));
      cage.position.y = 0.38;
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.06, 10), mat(variantColor ?? 0x239c80, 0.4));
      hub.rotation.x = Math.PI / 2;
      hub.position.y = 0.38;
      g.add(base, stem, cage, hub);
      break;
    }

    case 'gaming_monitor': {
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.035, 0.24), mat(0x22262d, 0.4, 0.6));
      base.position.y = 0.018;
      const stand = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.22, 0.05), mat(0x2a2f38, 0.35, 0.65));
      stand.position.set(0, 0.13, -0.05);
      const frame = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.4, 0.05), mat(0x1b1f25, 0.35, 0.5));
      frame.position.y = 0.36;
      const screen = new THREE.Mesh(
        new THREE.PlaneGeometry(0.62, 0.34),
        new THREE.MeshStandardMaterial({
          color: variantColor ?? 0x38bdf8,
          emissive: variantColor ?? 0x0ea5e9,
          emissiveIntensity: 0.85,
          roughness: 0.15,
        })
      );
      screen.position.set(0, 0.36, 0.028);
      g.add(base, stand, frame, screen);
      break;
    }

    case 'pc_tower': {
      const caseBody = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.56, 0.5), mat(0x1d2229, 0.38, 0.62));
      caseBody.position.y = 0.28;
      const rgbColor = variantColor ?? 0x22d3ee;
      const fan1 = new THREE.Mesh(
        new THREE.CylinderGeometry(0.075, 0.075, 0.03, 12),
        new THREE.MeshStandardMaterial({ color: rgbColor, emissive: rgbColor, emissiveIntensity: 1.0 })
      );
      fan1.rotation.x = Math.PI / 2;
      fan1.position.set(0, 0.4, 0.25);
      const fan2 = fan1.clone();
      fan2.position.y = 0.18;
      const strip = new THREE.Mesh(
        new THREE.BoxGeometry(0.03, 0.44, 0.38),
        new THREE.MeshStandardMaterial({ color: 0xf43f8e, emissive: 0xd92670, emissiveIntensity: 0.75 })
      );
      strip.position.set(0.135, 0.28, 0);
      g.add(caseBody, fan1, fan2, strip);
      break;
    }

    case 'gaming_chair': {
      const accent = variantColor ?? 0xec4899;
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.3, 0.06, 5), mat(0x22262d, 0.5, 0.5));
      base.position.y = 0.06;
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.045, 0.36, 8), mat(0x3b414a, 0.35, 0.75));
      stem.position.y = 0.26;
      const seat = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.1, 0.5), mat(0x1f232a, 0.65));
      seat.position.y = 0.46;
      const back = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.64, 0.1), mat(0x1f232a, 0.65));
      back.position.set(0, 0.8, -0.22);
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.62, 0.115), mat(accent, 0.45));
      stripe.position.set(0, 0.8, -0.22);
      g.add(base, stem, seat, back, stripe);
      break;
    }

    case 'energy_can': {
      const body = new THREE.Mesh(
        new THREE.CylinderGeometry(0.085, 0.085, 0.28, 12),
        mat(variantColor ?? 0x22d3ee, 0.28, 0.75)
      );
      body.position.y = 0.14;
      const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.086, 0.086, 0.03, 12), mat(0xd8dfe6, 0.2, 0.9));
      rim.position.y = 0.285;
      g.add(body, rim);
      break;
    }

    case 'pool_cue': {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.08, 10), mat(0x2d241e, 0.6));
      base.position.y = 0.04;
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.032, 1.24, 10), mat(variantColor ?? 0xc89a64, 0.55));
      shaft.position.y = 0.66;
      const wrap = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.28, 10), mat(0x1f1f1f, 0.85));
      wrap.position.y = 0.32;
      const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.019, 0.05, 8), mat(0x1e88e5, 0.75));
      tip.position.y = 1.29;
      g.add(base, shaft, wrap, tip);
      break;
    }

    case 'chalk_cube': {
      const cube = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.16, 0.18), mat(variantColor ?? 0x1e6bd6, 0.82));
      cube.position.y = 0.08;
      const top = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.02, 10), mat(0x4ca3ff, 0.9));
      top.position.y = 0.165;
      g.add(cube, top);
      break;
    }

    case 'ball_triangle': {
      const rack = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.07, 3), mat(0x6e4422, 0.65));
      rack.position.y = 0.035;
      g.add(rack);
      const bColors = [0xf2c94c, 0x1e56a8, 0xd83a2e, 0x8f4ea8, 0x239c80, 0x1a1a1a];
      const coords = [
        [0, -0.14],
        [-0.07, -0.02], [0.07, -0.02],
        [-0.14, 0.1], [0, 0.1], [0.14, 0.1],
      ];
      coords.forEach(([bx, bz], i) => {
        const ball = new THREE.Mesh(new THREE.SphereGeometry(0.062, 10, 8), mat(bColors[i % bColors.length], 0.18, 0.15));
        ball.position.set(bx, 0.08, bz);
        g.add(ball);
      });
      break;
    }

    case 'bar_stool': {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.26, 0.04, 14), mat(0xcad1d8, 0.25, 0.85));
      base.position.y = 0.02;
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.72, 10), mat(0xcad1d8, 0.25, 0.85));
      pole.position.y = 0.4;
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.018, 6, 16), mat(0xcad1d8, 0.25, 0.85));
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.28;
      const cushion = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.24, 0.12, 14), mat(variantColor ?? 0xb83227, 0.55));
      cushion.position.y = 0.78;
      g.add(base, pole, ring, cushion);
      break;
    }

    case 'gamepad': {
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.06, 0.18), mat(variantColor ?? 0xf4f5f7, 0.38));
      body.position.y = 0.06;
      const gripL = new THREE.Mesh(new THREE.CapsuleGeometry(0.042, 0.1, 4, 6), mat(variantColor ?? 0xf4f5f7, 0.4));
      gripL.rotation.x = Math.PI / 2;
      gripL.position.set(-0.14, 0.05, 0.08);
      const gripR = gripL.clone();
      gripR.position.x = 0.14;
      const light = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 0.025, 0.02),
        new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0ea5e9, emissiveIntensity: 1.0 })
      );
      light.position.set(0, 0.075, -0.09);
      g.add(body, gripL, gripR, light);
      break;
    }

    case 'arcade_cabinet': {
      const cabColor = variantColor ?? 0x6d28d9;
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.76, 1.5, 0.64), mat(cabColor, 0.45, 0.25));
      body.position.y = 0.75;
      const screen = new THREE.Mesh(
        new THREE.PlaneGeometry(0.58, 0.46),
        new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x06b6d4, emissiveIntensity: 0.9 })
      );
      screen.position.set(0, 1.06, 0.325);
      screen.rotation.x = -0.14;
      const deck = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.12, 0.28), mat(0x1f232a, 0.5));
      deck.position.set(0, 0.72, 0.38);
      const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.1, 6), mat(0xcad1d8, 0.3, 0.8));
      stick.position.set(-0.18, 0.82, 0.42);
      const knob = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 8), mat(0xef4444, 0.35));
      knob.position.set(-0.18, 0.88, 0.42);
      const marquee = new THREE.Mesh(
        new THREE.BoxGeometry(0.72, 0.18, 0.08),
        new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xeab308, emissiveIntensity: 0.8 })
      );
      marquee.position.set(0, 1.44, 0.3);
      g.add(body, screen, deck, stick, knob, marquee);
      break;
    }

    case 'beanbag_chair': {
      const bag = new THREE.Mesh(new THREE.SphereGeometry(0.42, 14, 12), mat(variantColor ?? 0xdb2777, 0.9));
      bag.scale.set(1.08, 0.68, 1.05);
      bag.position.y = 0.26;
      const top = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 10), mat(variantColor ?? 0xdb2777, 0.92));
      top.position.set(0, 0.38, -0.1);
      g.add(bag, top);
      break;
    }

    case 'headset_stand': {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.04, 12), mat(0x1f232a, 0.4, 0.7));
      base.position.y = 0.02;
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.36, 8), mat(0x2c3242, 0.4, 0.7));
      pole.position.y = 0.2;
      const arc = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.022, 8, 14, Math.PI), mat(variantColor ?? 0x22d3ee, 0.45));
      arc.position.y = 0.32;
      const cupL = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.045, 10), mat(0x1f232a, 0.6));
      cupL.rotation.z = Math.PI / 2;
      cupL.position.set(-0.11, 0.28, 0);
      const cupR = cupL.clone();
      cupR.position.x = 0.11;
      g.add(base, pole, arc, cupL, cupR);
      break;
    }

    case 'barber_chair': {
      const leather = variantColor ?? 0xb83227;
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.08, 16), mat(0xd0d6dc, 0.22, 0.88));
      base.position.y = 0.04;
      const pump = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.34, 12), mat(0xcad1d8, 0.22, 0.88));
      pump.position.y = 0.25;
      const seat = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.14, 0.56), mat(leather, 0.52));
      seat.position.y = 0.48;
      const back = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.58, 0.14), mat(leather, 0.52));
      back.position.set(0, 0.8, -0.24);
      const headrest = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.16, 0.1), mat(leather, 0.52));
      headrest.position.set(0, 1.12, -0.24);
      const armL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 0.44), mat(0xd0d6dc, 0.25, 0.85));
      armL.position.set(-0.32, 0.62, 0.02);
      const armR = armL.clone();
      armR.position.x = 0.32;
      g.add(base, pump, seat, back, headrest, armL, armR);
      break;
    }

    case 'barber_pole': {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.12, 14), mat(0xcad1d8, 0.25, 0.88));
      base.position.y = 0.06;
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.96, 14), mat(0xfafafa, 0.3));
      pole.position.y = 0.6;
      for (let i = 0; i < 4; i++) {
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(0.135, 0.032, 6, 16),
          mat(i % 2 === 0 ? 0xd83226 : 0x1e56a8, 0.35)
        );
        ring.rotation.x = Math.PI / 2 + 0.35;
        ring.position.y = 0.26 + i * 0.22;
        g.add(ring);
      }
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.145, 14, 10), mat(0xd0d6dc, 0.2, 0.9));
      cap.position.y = 1.12;
      g.add(base, pole, cap);
      break;
    }

    case 'hair_dryer': {
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.075, 0.24, 10), mat(variantColor ?? 0x22262e, 0.35, 0.5));
      body.rotation.x = Math.PI / 2;
      body.position.set(0, 0.22, 0);
      const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 0.09, 10), mat(0xd0d6dc, 0.3, 0.8));
      nozzle.rotation.x = Math.PI / 2;
      nozzle.position.set(0, 0.22, 0.15);
      const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.22, 8), mat(variantColor ?? 0x22262e, 0.4));
      handle.position.set(0, 0.11, -0.04);
      g.add(body, nozzle, handle);
      break;
    }

    case 'spray_bottle': {
      const bottle = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.095, 0.24, 12), mat(variantColor ?? 0x38bdf8, 0.32));
      bottle.position.y = 0.12;
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.045, 0.07, 10), mat(0xfafafa, 0.4));
      neck.position.y = 0.27;
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.05, 0.055), mat(0xfafafa, 0.4));
      head.position.set(0.03, 0.32, 0);
      g.add(bottle, neck, head);
      break;
    }

    case 'tree_stump': {
      const bark = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.42, 0.48, 12), mat(0x6e4729, 0.94));
      bark.position.y = 0.24;
      const top = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.04, 12), mat(0xd8b47c, 0.86));
      top.position.y = 0.48;
      g.add(bark, top);
      break;
    }

    case 'mushroom_cluster': {
      const spots = [
        [0, 0, 1.0],
        [-0.18, 0.1, 0.72],
        [0.16, -0.08, 0.6],
      ];
      const capColor = variantColor ?? 0xd83a2e;
      spots.forEach(([mx, mz, s]) => {
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.045 * s, 0.06 * s, 0.22 * s, 8), mat(0xf6efe0, 0.82));
        stem.position.set(mx, 0.11 * s, mz);
        const cap = new THREE.Mesh(new THREE.SphereGeometry(0.16 * s, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat(capColor, 0.55));
        cap.position.set(mx, 0.2 * s, mz);
        g.add(stem, cap);
      });
      break;
    }

    case 'camping_tent': {
      const tentColor = variantColor ?? 0x239c80;
      const body = new THREE.Mesh(
        new THREE.ConeGeometry(0.82, 1.1, 4),
        mat(tentColor, 0.82)
      );
      body.rotation.y = Math.PI / 4;
      body.scale.set(1.0, 0.95, 1.2);
      body.position.y = 0.52;
      const door = new THREE.Mesh(
        new THREE.ConeGeometry(0.32, 0.62, 3),
        mat(0x1f2429, 0.9)
      );
      door.position.set(0, 0.31, 0.56);
      g.add(body, door);
      break;
    }

    case 'rock_boulder': {
      const rock = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.46, 0),
        mat(variantColor ?? 0x7a807c, 0.92)
      );
      rock.scale.set(1.08, 0.72, 0.95);
      rock.position.y = 0.28;
      g.add(rock);
      break;
    }

    case 'lily_pad': {
      const pad = new THREE.Mesh(
        new THREE.CylinderGeometry(0.42, 0.42, 0.04, 14, 1, false, 0, Math.PI * 1.82),
        mat(variantColor ?? 0x2e8b57, 0.65)
      );
      pad.position.y = 0.03;
      const flower = new THREE.Mesh(
        new THREE.ConeGeometry(0.11, 0.14, 7),
        mat(0xf472b6, 0.5)
      );
      flower.rotation.x = Math.PI;
      flower.position.set(0.12, 0.1, 0.05);
      g.add(pad, flower);
      break;
    }

    case 'swamp_frog': {
      const skin = variantColor ?? 0x3b9c4a;
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 10), mat(skin, 0.48));
      body.scale.set(1.08, 0.78, 1.15);
      body.position.y = 0.14;
      const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 8), mat(0xffffff, 0.3));
      eyeL.position.set(-0.1, 0.28, 0.1);
      const eyeR = eyeL.clone();
      eyeR.position.x = 0.1;
      const pL = new THREE.Mesh(new THREE.SphereGeometry(0.032, 6, 6), mat(0x181818, 0.2));
      pL.position.set(-0.1, 0.29, 0.155);
      const pR = pL.clone();
      pR.position.x = 0.1;
      g.add(body, eyeL, eyeR, pL, pR);
      break;
    }

    case 'reed_bundle': {
      const offsets = [[-0.08, -0.04, 0.08], [0.09, 0.05, -0.07], [0, -0.08, 0.03], [-0.04, 0.09, -0.05]];
      offsets.forEach(([rx, rz, tilt]) => {
        const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.024, 0.92, 6), mat(0x567d3c, 0.85));
        stalk.position.set(rx, 0.46, rz);
        stalk.rotation.z = tilt;
        const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.24, 8), mat(0x5c3820, 0.9));
        tip.position.set(rx - Math.sin(tilt) * 0.42, 0.88, rz);
        tip.rotation.z = tilt;
        g.add(stalk, tip);
      });
      break;
    }

    case 'swamp_lantern': {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 0.56, 8), mat(0x4f3524, 0.9));
      post.position.y = 0.28;
      const cage = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.12, 0.26, 6),
        new THREE.MeshStandardMaterial({ color: 0xb7f57a, emissive: 0x76e034, emissiveIntensity: 0.9 })
      );
      cage.position.y = 0.66;
      const cap = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.16, 6), mat(0x2a2e2c, 0.55));
      cap.position.y = 0.84;
      g.add(post, cage, cap);
      break;
    }

    default: {
      const box = new THREE.Mesh(
        new THREE.BoxGeometry(0.6, 0.6, 0.6),
        mat(0xc85a32)
      );
      box.position.y = 0.3;
      g.add(box);
    }
  }

  return addShadows(g);
}

/**
 * Stylized 3D character mesh matching the selected prebuilt portrait colors.
 */
export function createCharacterMesh(charDef, isHunter = false) {
  const g = new THREE.Group();

  // Legs
  const legGeo = new THREE.CapsuleGeometry(0.11, 0.42, 4, 8);
  const pantsMat = mat(isHunter ? 0x262932 : 0x3b4859, 0.8);
  const leftLeg = new THREE.Mesh(legGeo, pantsMat);
  leftLeg.position.set(-0.14, 0.36, 0);
  const rightLeg = leftLeg.clone();
  rightLeg.position.x = 0.14;

  // Torso
  const torso = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.24, 0.46, 6, 10),
    mat(charDef.shirtColor, 0.68)
  );
  torso.position.y = 0.96;

  // Trim collar / scarf
  const collar = new THREE.Mesh(
    new THREE.TorusGeometry(0.17, 0.055, 8, 14),
    mat(isHunter ? 0xc85a32 : charDef.trimColor, 0.6)
  );
  collar.rotation.x = Math.PI / 2;
  collar.position.y = 1.24;

  // Head
  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.24, 14, 12),
    mat(charDef.skinColor, 0.6)
  );
  head.position.y = 1.54;

  // Hair cap (sits on top & back of head so the front face at +Z is fully open!)
  const hair = new THREE.Mesh(
    new THREE.SphereGeometry(0.252, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.52),
    mat(charDef.hairColor, 0.85)
  );
  hair.position.set(0, 1.57, -0.02);
  hair.rotation.x = -0.18;

  // Expressive face on +Z: sclera, pupils, eyebrows, nose, mouth & ears
  const scleraGeo = new THREE.SphereGeometry(0.042, 8, 8);
  const scleraMat = mat(0xffffff, 0.35);
  const pupilGeo = new THREE.SphereGeometry(0.024, 6, 6);
  const pupilMat = mat(0x181310, 0.2);

  const leftSclera = new THREE.Mesh(scleraGeo, scleraMat);
  leftSclera.position.set(-0.085, 1.54, 0.205);
  const rightSclera = leftSclera.clone();
  rightSclera.position.x = 0.085;

  const leftEye = new THREE.Mesh(pupilGeo, pupilMat);
  leftEye.position.set(-0.085, 1.54, 0.236);
  const rightEye = leftEye.clone();
  rightEye.position.x = 0.085;

  const browGeo = new THREE.BoxGeometry(0.085, 0.022, 0.025);
  const browMat = mat(charDef.hairColor, 0.85);
  const leftBrow = new THREE.Mesh(browGeo, browMat);
  leftBrow.position.set(-0.085, 1.605, 0.225);
  leftBrow.rotation.z = isHunter ? -0.22 : 0.06;
  const rightBrow = new THREE.Mesh(browGeo, browMat);
  rightBrow.position.set(0.085, 1.605, 0.225);
  rightBrow.rotation.z = isHunter ? 0.22 : -0.06;

  const nose = new THREE.Mesh(
    new THREE.SphereGeometry(0.032, 8, 6),
    mat(charDef.skinColor, 0.65)
  );
  nose.scale.set(0.9, 0.85, 1.25);
  nose.position.set(0, 1.49, 0.235);

  const mouth = new THREE.Mesh(
    new THREE.BoxGeometry(0.095, 0.02, 0.022),
    mat(isHunter ? 0x3b1e16 : 0x5c2f24, 0.8)
  );
  mouth.position.set(0, 1.43, 0.22);

  const earGeo = new THREE.SphereGeometry(0.042, 6, 6);
  const earMat = mat(charDef.skinColor, 0.65);
  const leftEar = new THREE.Mesh(earGeo, earMat);
  leftEar.position.set(-0.24, 1.53, 0);
  const rightEar = leftEar.clone();
  rightEar.position.x = 0.24;

  // Arms
  const armGeo = new THREE.CapsuleGeometry(0.078, 0.36, 4, 8);
  const armMat = mat(charDef.shirtColor, 0.7);
  const leftArm = new THREE.Mesh(armGeo, armMat);
  leftArm.position.set(-0.34, 0.98, 0);
  leftArm.rotation.z = -0.14;
  const rightArm = leftArm.clone();
  rightArm.position.x = 0.34;
  rightArm.rotation.z = 0.14;

  // Hunter holds a stylized wood-and-brass rifle pointing forward (+Z, same side as face!)
  if (isHunter) {
    const rifle = createHunterRifleMesh();
    rifle.position.set(0.32, 0.98, 0.34);
    rifle.rotation.y = Math.PI; // rifle barrel is along local -Z, so rotate PI to face +Z!
    rightArm.rotation.x = -1.15;
    rightArm.position.set(0.32, 1.02, 0.2);
    g.add(rifle);
  }

  g.add(
    leftLeg, rightLeg, torso, collar, head, hair,
    leftSclera, rightSclera, leftEye, rightEye,
    leftBrow, rightBrow, nose, mouth, leftEar, rightEar,
    leftArm, rightArm
  );
  return addShadows(g);
}

/**
 * Stylized low-poly wood, steel & brass rifle used for both the Hunter's 3D character
 * and the first-person viewmodel attached to the camera.
 */
export function createHunterRifleMesh() {
  const r = new THREE.Group();

  // Wooden stock & forend
  const stock = new THREE.Mesh(
    new THREE.BoxGeometry(0.075, 0.13, 0.42),
    mat(0x7c4824, 0.72)
  );
  stock.position.set(0, -0.04, 0.28);

  const grip = new THREE.Mesh(
    new THREE.BoxGeometry(0.068, 0.14, 0.08),
    mat(0x693b1d, 0.75)
  );
  grip.position.set(0, -0.09, 0.1);
  grip.rotation.x = 0.32;

  const forend = new THREE.Mesh(
    new THREE.BoxGeometry(0.068, 0.075, 0.42),
    mat(0x885229, 0.7)
  );
  forend.position.set(0, -0.015, -0.2);

  // Steel receiver & barrel
  const receiver = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 0.09, 0.26),
    mat(0x2f343c, 0.36, 0.78)
  );
  receiver.position.set(0, 0.02, -0.02);

  const barrel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.02, 0.024, 0.78, 10),
    mat(0x2a2f36, 0.32, 0.85)
  );
  barrel.rotation.x = Math.PI / 2;
  barrel.position.set(0, 0.032, -0.46);

  // Brass barrel bands & bolt handle
  const band = new THREE.Mesh(
    new THREE.CylinderGeometry(0.038, 0.038, 0.045, 10),
    mat(0xd7a33d, 0.3, 0.82)
  );
  band.rotation.x = Math.PI / 2;
  band.position.set(0, 0.02, -0.34);

  const muzzleRing = new THREE.Mesh(
    new THREE.CylinderGeometry(0.028, 0.028, 0.05, 10),
    mat(0xd7a33d, 0.3, 0.85)
  );
  muzzleRing.rotation.x = Math.PI / 2;
  muzzleRing.position.set(0, 0.032, -0.83);

  const bolt = new THREE.Mesh(
    new THREE.SphereGeometry(0.024, 8, 8),
    mat(0xe0b44b, 0.25, 0.85)
  );
  bolt.position.set(0.068, 0.035, 0.02);

  // Top scope
  const scopeMount = new THREE.Mesh(
    new THREE.BoxGeometry(0.032, 0.045, 0.14),
    mat(0x262a30, 0.4, 0.75)
  );
  scopeMount.position.set(0, 0.085, -0.04);

  const scopeTube = new THREE.Mesh(
    new THREE.CylinderGeometry(0.032, 0.028, 0.34, 12),
    mat(0x21252a, 0.28, 0.82)
  );
  scopeTube.rotation.x = Math.PI / 2;
  scopeTube.position.set(0, 0.115, -0.04);

  const scopeLens = new THREE.Mesh(
    new THREE.CircleGeometry(0.026, 12),
    new THREE.MeshBasicMaterial({ color: 0x62d9e8 })
  );
  scopeLens.position.set(0, 0.115, -0.212);
  scopeLens.rotation.y = Math.PI;

  r.add(stock, grip, forend, receiver, barrel, band, muzzleRing, bolt, scopeMount, scopeTube, scopeLens);
  return addShadows(r);
}

/**
 * Floating 3D nameplate sprite displaying the character's prebuilt circular portrait + name.
 */
export function createNameplateSprite(charDef, roleLabel = '') {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 112;
  const ctx = canvas.getContext('2d');

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;

  const spriteMat = new THREE.SpriteMaterial({
    map: tex,
    depthTest: false,
    transparent: true,
  });
  const sprite = new THREE.Sprite(spriteMat);
  sprite.scale.set(1.65, 0.72, 1);
  sprite.renderOrder = 10;

  let loadedImg = avatarTextureCache.get(charDef.avatar) || null;

  const draw = () => {
    ctx.clearRect(0, 0, 256, 112);
    // Pill background
    ctx.fillStyle = 'rgba(22, 18, 15, 0.82)';
    ctx.strokeStyle = roleLabel === 'HUNTER' ? '#e0663b' : charDef.accent;
    ctx.lineWidth = 4;
    roundRect(ctx, 22, 18, 212, 76, 38);
    ctx.fill();
    ctx.stroke();

    // Circular avatar
    ctx.save();
    ctx.beginPath();
    ctx.arc(62, 56, 30, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();
    if (loadedImg) {
      ctx.drawImage(loadedImg, 32, 26, 60, 60);
    } else {
      ctx.fillStyle = charDef.accent;
      ctx.fillRect(32, 26, 60, 60);
    }
    ctx.restore();

    ctx.beginPath();
    ctx.arc(62, 56, 30, 0, Math.PI * 2);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Name
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 30px "Fredoka", system-ui, sans-serif';
    ctx.textBaseline = 'middle';
    ctx.fillText(charDef.name, 104, roleLabel ? 46 : 56);

    if (roleLabel) {
      ctx.fillStyle = roleLabel === 'HUNTER' ? '#ff9d78' : '#7ae6c4';
      ctx.font = '800 15px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillText(roleLabel, 104, 72);
    }
    tex.needsUpdate = true;
  };

  draw();

  if (!loadedImg) {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      loadedImg = img;
      avatarTextureCache.set(charDef.avatar, img);
      draw();
    };
    img.src = charDef.avatar;
  }

  return sprite;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function disposeObject(obj) {
  obj.traverse((child) => {
    if (child.isSprite && child.material?.map) {
      child.material.map.dispose();
      child.material.dispose();
    }
  });
}
