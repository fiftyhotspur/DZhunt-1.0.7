export const CHARACTERS = [
  {
    id: 'adel',
    name: 'Adel',
    roleHint: 'Player',
    avatar: './assets/avatars/adel.jpg',
    accent: '#1e4fa8',
    shirtColor: 0x1e4fa8,
    trimColor: 0xf4ede0,
    skinColor: 0xc9966f,
    hairColor: 0x1d1714,
  },
  {
    id: 'khaled',
    name: 'Khaled',
    roleHint: 'Player',
    avatar: './assets/avatars/khaled.jpg',
    accent: '#c85a32',
    shirtColor: 0xc85a32,
    trimColor: 0xf7eee0,
    skinColor: 0xc68e66,
    hairColor: 0x221914,
  },
  {
    id: 'mahboul',
    name: 'Mahboul',
    roleHint: 'Player',
    avatar: './assets/avatars/Mahboul.jpg',
    accent: '#e0a526',
    shirtColor: 0xe0a526,
    trimColor: 0x221c18,
    skinColor: 0xba825b,
    hairColor: 0x1b1512,
  },
  {
    id: 'mourad',
    name: 'Mourad',
    roleHint: 'Player',
    avatar: './assets/avatars/Mourad.jpg',
    accent: '#239c80',
    shirtColor: 0x239c80,
    trimColor: 0xf7f5ef,
    skinColor: 0xd09d78,
    hairColor: 0x201813,
  },
  {
    id: 'nani',
    name: 'Nani',
    roleHint: 'Player',
    avatar: './assets/avatars/Nani.jpg',
    accent: '#9b3e6e',
    shirtColor: 0x9b3e6e,
    trimColor: 0xfbf5e8,
    skinColor: 0xc9966f,
    hairColor: 0x241914,
  },
  {
    id: 'pinou',
    name: 'Pinou',
    roleHint: 'Player',
    avatar: './assets/avatars/pinou.jpg',
    accent: '#4a6b48',
    shirtColor: 0x4a6b48,
    trimColor: 0xf1f3ee,
    skinColor: 0xc8936c,
    hairColor: 0x1d1714,
  },
  {
    id: 'sofi',
    name: 'Sofi',
    roleHint: 'Player',
    avatar: './assets/avatars/sofi.jpg',
    accent: '#3b6ea5',
    shirtColor: 0x3b6ea5,
    trimColor: 0xffe099,
    skinColor: 0xcfa07b,
    hairColor: 0x221914,
  },
  {
    id: 'tamim',
    name: 'Tamim',
    roleHint: 'Player',
    avatar: './assets/avatars/tamim.jpg',
    accent: '#b84333',
    shirtColor: 0xb84333,
    trimColor: 0xf4ede0,
    skinColor: 0xc28a62,
    hairColor: 0x1b1512,
  },
  {
    id: 'wahid',
    name: 'Wahid',
    roleHint: 'Player',
    avatar: './assets/avatars/wahid.jpg',
    accent: '#6b4c9a',
    shirtColor: 0x6b4c9a,
    trimColor: 0xf7f5ef,
    skinColor: 0xc8946e,
    hairColor: 0x1f1814,
  },
];

export const CHARACTER_MAP = Object.fromEntries(CHARACTERS.map((c) => [c.id, c]));

export function makeCustomAvatarDataUrl(name = 'P', accent = '#c85a32') {
  const letter = (name.trim()[0] || 'P').toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128">
    <rect width="128" height="128" rx="64" fill="${accent}"/>
    <text x="64" y="70" font-family="Fredoka, system-ui, sans-serif" font-size="60" font-weight="700" fill="#fff" text-anchor="middle" dominant-baseline="middle">${letter}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export function getCharacter(id, customName = '', customAccent = '#c85a32') {
  if (id === 'custom') {
    const cleanName = (customName || 'Guest').trim().slice(0, 16) || 'Guest';
    const accent = /^#[0-9a-fA-F]{6}$/.test(customAccent || '') ? customAccent : '#c85a32';
    return {
      id: 'custom',
      name: cleanName,
      roleHint: 'Custom',
      avatar: makeCustomAvatarDataUrl(cleanName, accent),
      accent,
      shirtColor: parseInt(accent.slice(1), 16),
      trimColor: 0xfbf5e8,
      skinColor: 0xc9966f,
      hairColor: 0x1d1714,
    };
  }
  return CHARACTER_MAP[id] || CHARACTERS[0];
}
