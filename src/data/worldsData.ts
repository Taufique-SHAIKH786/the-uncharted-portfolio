export type WorldId = 'freedom' | 'aim' | 'discipline' | 'expression';

export type EmotionalDimensionId =
  | 'ishq'
  | 'khaamoshi'
  | 'falsafa'
  | 'junoon'
  | 'beyond-words';

export interface PursuitWorld {
  id: WorldId;
  code: string;
  title: string;
  activity: string;
  caption: string;
  trailForm: string;
  videoSrc: string;
  zPosition: number;
  progressCenter: number;
}

export interface ShayariVerse {
  id: string;
  dimension: EmotionalDimensionId;
  urdu?: string;
  hindi?: string;
  english?: string;
  note?: string;
}

export interface EmotionalDimension {
  id: EmotionalDimensionId;
  title: string;
  urdu: string;
  hindi: string;
  meaning: string;
  atmosphereHex: string;
  lightIntensity: number;
  ambientNote: string;
}

export const PURSUIT_WORLDS: PursuitWorld[] = [
  {
    id: 'freedom',
    code: 'WORLD 01',
    title: 'THE FREEDOM',
    activity: 'Horse Riding',
    caption: 'Some horizons exist to be explored.',
    trailForm: 'THE DISTANT HORIZON',
    videoSrc: '/videos/freedom-horse.mp4',
    zPosition: 0,
    progressCenter: 0.12,
  },
  {
    id: 'aim',
    code: 'WORLD 02',
    title: 'THE AIM',
    activity: 'Archery',
    caption: 'Focus gives direction to ambition.',
    trailForm: 'THE ARROW TRAJECTORY',
    videoSrc: '/videos/aim-archery.mp4',
    zPosition: -28,
    progressCenter: 0.37,
  },
  {
    id: 'discipline',
    code: 'WORLD 03',
    title: 'THE DISCIPLINE',
    activity: 'Sword Fighting',
    caption: 'True strength knows when to be still.',
    trailForm: 'THE METALLIC LIGHT TRAIL',
    videoSrc: '/videos/discipline-sword.mp4',
    zPosition: -56,
    progressCenter: 0.62,
  },
  {
    id: 'expression',
    code: 'WORLD 04',
    title: 'THE EXPRESSION',
    activity: 'Shayari & Poetry',
    caption: 'Some feelings find their voice through words.',
    trailForm: 'THE FLOWING INK STROKE',
    videoSrc: '/videos/expression-poetry.mp4',
    zPosition: -84,
    progressCenter: 0.86,
  },
];

export const EMOTIONAL_DIMENSIONS: EmotionalDimension[] = [
  {
    id: 'ishq',
    title: 'ISHQ',
    urdu: 'عشق',
    hindi: 'इश्क़',
    meaning: 'Love and affection.',
    atmosphereHex: '#e8e2d8',
    lightIntensity: 1.5,
    ambientNote: 'Warm platinum luminosity and slow drifting silver embers.',
  },
  {
    id: 'khaamoshi',
    title: 'KHAAMOSHI',
    urdu: 'خاموشی',
    hindi: 'ख़ामोशी',
    meaning: 'Silence, pain and unspoken emotions.',
    atmosphereHex: '#8e95a0',
    lightIntensity: 0.9,
    ambientNote: 'Deep obsidian stillness with faint mist and suspended ink.',
  },
  {
    id: 'falsafa',
    title: 'FALSAFA',
    urdu: 'فلسفہ',
    hindi: 'फ़लसफ़ा',
    meaning: 'Philosophy and thoughts on life.',
    atmosphereHex: '#c7ccd2',
    lightIntensity: 1.25,
    ambientNote: 'Balanced chiaroscuro reflections and geometric equilibrium.',
  },
  {
    id: 'junoon',
    title: 'JUNOON',
    urdu: 'جنون',
    hindi: 'जुनून',
    meaning: 'Ambition, courage and determination.',
    atmosphereHex: '#ffffff',
    lightIntensity: 1.85,
    ambientNote: 'High-contrast metallic highlights and ascending spark streams.',
  },
  {
    id: 'beyond-words',
    title: 'BEYOND WORDS',
    urdu: 'الفاظ سے پرے',
    hindi: 'शब्दों से परे',
    meaning: 'Unclassified thoughts and mixed emotions.',
    atmosphereHex: '#b8bec6',
    lightIntensity: 1.15,
    ambientNote: 'Weightless silver fog where memory dissolves into light.',
  },
];

/**
 * AUTHENTIC SHAYARI ARCHIVE
 * Strictly empty until Taufique supplies his own original verses.
 * Never invent poetry and present it as Taufique's writing.
 * Visitors / Taufique can also preview verses live inside World 04.
 */
export const SUPPLIED_SHAYARI: ShayariVerse[] = [];
