import { SURAHS } from './surahs';

export type RevelationPlace = 'makkah' | 'madinah';

export interface QuranSurah {
  number: number;
  name: string;
  arabic: string;
  ayahCount: number;
  meaning: string;
  revelationOrder: number;
  place: RevelationPlace;
}

const MEANINGS = [
  'The Opener',
  'The Cow',
  'Family of Imran',
  'The Women',
  'The Table Spread',
  'The Cattle',
  'The Heights',
  'The Spoils of War',
  'The Repentance',
  'Jonah',
  'Hud',
  'Joseph',
  'The Thunder',
  'Abraham',
  'The Rocky Tract',
  'The Bee',
  'The Night Journey',
  'The Cave',
  'Mary',
  'Ta-Ha',
  'The Prophets',
  'The Pilgrimage',
  'The Believers',
  'The Light',
  'The Criterion',
  'The Poets',
  'The Ant',
  'The Stories',
  'The Spider',
  'The Romans',
  'Luqman',
  'The Prostration',
  'The Combined Forces',
  'Sheba',
  'Originator',
  'Ya-Sin',
  'Those Ranged in Ranks',
  'Sad',
  'The Troops',
  'The Forgiver',
  'Explained in Detail',
  'The Consultation',
  'The Gold Adornments',
  'The Smoke',
  'The Crouching',
  'The Wind-Curved Sandhills',
  'Muhammad',
  'The Victory',
  'The Rooms',
  'Qaf',
  'The Winnowing Winds',
  'The Mount',
  'The Star',
  'The Moon',
  'The Beneficent',
  'The Inevitable',
  'The Iron',
  'The Pleading Woman',
  'The Exile',
  'She That Is Examined',
  'The Ranks',
  'The Congregation',
  'The Hypocrites',
  'Mutual Disillusion',
  'The Divorce',
  'The Prohibition',
  'The Sovereignty',
  'The Pen',
  'The Reality',
  'The Ascending Stairways',
  'Noah',
  'The Jinn',
  'The Enshrouded One',
  'The Cloaked One',
  'The Resurrection',
  'The Human',
  'The Emissaries',
  'The Tidings',
  'Those Who Drag Forth',
  'He Frowned',
  'The Overthrowing',
  'The Cleaving',
  'The Defrauding',
  'The Sundering',
  'The Mansions of the Stars',
  'The Nightcomer',
  'The Most High',
  'The Overwhelming',
  'The Dawn',
  'The City',
  'The Sun',
  'The Night',
  'The Morning Hours',
  'The Relief',
  'The Fig',
  'The Clot',
  'The Power',
  'The Clear Proof',
  'The Earthquake',
  'The Courser',
  'The Calamity',
  'The Rivalry in World Increase',
  'The Declining Day',
  'The Traducer',
  'The Elephant',
  'Quraysh',
  'The Small Kindnesses',
  'The Abundance',
  'The Disbelievers',
  'The Divine Support',
  'The Palm Fiber',
  'The Sincerity',
  'The Daybreak',
  'Mankind',
];

/** Chronological order of revelation, indexed by surah number - 1. */
const REVELATION_ORDER = [5, 87, 89, 92, 112, 55, 39, 88, 113, 51, 52, 53, 96, 72, 54, 70, 50, 69, 44, 45, 73, 103, 74, 102, 42, 47, 48, 49, 85, 84, 57, 75, 90, 58, 43, 41, 56, 38, 59, 60, 61, 62, 63, 64, 65, 66, 95, 111, 106, 34, 67, 76, 23, 37, 97, 46, 94, 105, 101, 91, 109, 110, 104, 108, 99, 107, 77, 2, 78, 79, 71, 40, 3, 4, 31, 98, 33, 80, 81, 24, 7, 82, 86, 83, 27, 36, 8, 68, 10, 35, 26, 9, 11, 12, 28, 1, 25, 100, 93, 14, 30, 16, 13, 32, 19, 29, 17, 15, 18, 114, 6, 22, 20, 21];

const MADINAN = new Set([2, 3, 4, 5, 8, 9, 13, 22, 24, 33, 47, 48, 49, 55, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 76, 98, 99, 110]);

/** Your existing surah list plus meaning, revelation order and place. */
export const QURAN_SURAHS: QuranSurah[] = SURAHS.map((s): QuranSurah => ({
  number: s.number,
  name: s.name,
  arabic: s.arabic,
  ayahCount: s.ayahCount,
  meaning: MEANINGS[s.number - 1],
  revelationOrder: REVELATION_ORDER[s.number - 1],
  place: MADINAN.has(s.number) ? 'madinah' : 'makkah',
}));

export interface Juz {
  number: number;
  start: { surah: number; ayah: number };
  end: { surah: number; ayah: number };
  /** Opening words of the juz, in Arabic. */
  arabic: string;
}

export const JUZ_LIST: Juz[] = [
  { number: 1, start: { surah: 1, ayah: 1 }, end: { surah: 2, ayah: 141 }, arabic: 'الم' },
  { number: 2, start: { surah: 2, ayah: 142 }, end: { surah: 2, ayah: 252 }, arabic: 'سيقول' },
  { number: 3, start: { surah: 2, ayah: 253 }, end: { surah: 3, ayah: 92 }, arabic: 'تلك الرسل' },
  { number: 4, start: { surah: 3, ayah: 93 }, end: { surah: 4, ayah: 23 }, arabic: 'لن تنالوا' },
  { number: 5, start: { surah: 4, ayah: 24 }, end: { surah: 4, ayah: 147 }, arabic: 'والمحصنات' },
  { number: 6, start: { surah: 4, ayah: 148 }, end: { surah: 5, ayah: 81 }, arabic: 'لا يحب الله' },
  { number: 7, start: { surah: 5, ayah: 82 }, end: { surah: 6, ayah: 110 }, arabic: 'وإذا سمعوا' },
  { number: 8, start: { surah: 6, ayah: 111 }, end: { surah: 7, ayah: 87 }, arabic: 'ولو أننا' },
  { number: 9, start: { surah: 7, ayah: 88 }, end: { surah: 8, ayah: 40 }, arabic: 'قال الملأ' },
  { number: 10, start: { surah: 8, ayah: 41 }, end: { surah: 9, ayah: 92 }, arabic: 'واعلموا' },
  { number: 11, start: { surah: 9, ayah: 93 }, end: { surah: 11, ayah: 5 }, arabic: 'يعتذرون' },
  { number: 12, start: { surah: 11, ayah: 6 }, end: { surah: 12, ayah: 52 }, arabic: 'وما من دابة' },
  { number: 13, start: { surah: 12, ayah: 53 }, end: { surah: 14, ayah: 52 }, arabic: 'وما أبرئ' },
  { number: 14, start: { surah: 15, ayah: 1 }, end: { surah: 16, ayah: 128 }, arabic: 'ربما' },
  { number: 15, start: { surah: 17, ayah: 1 }, end: { surah: 18, ayah: 74 }, arabic: 'سبحان الذي' },
  { number: 16, start: { surah: 18, ayah: 75 }, end: { surah: 20, ayah: 135 }, arabic: 'قال ألم' },
  { number: 17, start: { surah: 21, ayah: 1 }, end: { surah: 22, ayah: 78 }, arabic: 'اقترب للناس' },
  { number: 18, start: { surah: 23, ayah: 1 }, end: { surah: 25, ayah: 20 }, arabic: 'قد أفلح' },
  { number: 19, start: { surah: 25, ayah: 21 }, end: { surah: 27, ayah: 55 }, arabic: 'وقال الذين' },
  { number: 20, start: { surah: 27, ayah: 56 }, end: { surah: 29, ayah: 45 }, arabic: 'أمن خلق' },
  { number: 21, start: { surah: 29, ayah: 46 }, end: { surah: 33, ayah: 30 }, arabic: 'اتل ما أوحي' },
  { number: 22, start: { surah: 33, ayah: 31 }, end: { surah: 36, ayah: 27 }, arabic: 'ومن يقنت' },
  { number: 23, start: { surah: 36, ayah: 28 }, end: { surah: 39, ayah: 31 }, arabic: 'وما لي' },
  { number: 24, start: { surah: 39, ayah: 32 }, end: { surah: 41, ayah: 46 }, arabic: 'فمن أظلم' },
  { number: 25, start: { surah: 41, ayah: 47 }, end: { surah: 45, ayah: 37 }, arabic: 'إليه يرد' },
  { number: 26, start: { surah: 46, ayah: 1 }, end: { surah: 51, ayah: 30 }, arabic: 'حم' },
  { number: 27, start: { surah: 51, ayah: 31 }, end: { surah: 57, ayah: 29 }, arabic: 'قال فما خطبكم' },
  { number: 28, start: { surah: 58, ayah: 1 }, end: { surah: 66, ayah: 12 }, arabic: 'قد سمع الله' },
  { number: 29, start: { surah: 67, ayah: 1 }, end: { surah: 77, ayah: 50 }, arabic: 'تبارك الذي' },
  { number: 30, start: { surah: 78, ayah: 1 }, end: { surah: 114, ayah: 6 }, arabic: 'عم' },
];

/* ---------- Mock page data (replace with real data later) ---------- */

export const CONTINUE_READING = {
  surah: 1,
  ayah: 2,
  arabic: 'ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَـٰلَمِينَ',
  /** Translation shown under the verse, per UI language (swap for the user's chosen translation later). */
  translation: {
    en: 'All praise is due to Allah, Lord of the worlds —',
    ar: 'الثناء الكامل لله ربّ العالمين',
  },
};

export const ROOT_OF_THE_DAY = {
  letters: 'ر - ح - م',
  occurrences: 339,
  firstAppears: { surah: 1, ayah: 1 },
};
