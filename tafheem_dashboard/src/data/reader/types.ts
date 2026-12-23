export interface ReaderWord {
  /** Arabic token (may be a short phrase, e.g. "وَإِيَّاكَ نَسْتَعِينُ"). */
  ar: string;
  translit: string;
  gloss: string;
  /** Key into the word/root database. */
  id: string;
}

export interface ReaderVerse {
  /** "2:255" */
  key: string;
  ayah: number;
  words: ReaderWord[];
  /** Default translation (Saheeh International). Other translators come from TRANSLATIONS. */
  translation?: string;
}

export interface ReaderWordEntry {
  arabic: string;
  root: string;
  translit: string;
  /** e.g. "68× in Qur'an" */
  occCount: string;
  meaning: string;
  /** May contain <em>. */
  etymology: string;
  /** May contain <em>. */
  lexicon: string;
  arabicLex: string;
  pos: string;
  /** grammatical case */
  c: string;
  def: string;
  num: string;
  gender?: string;
}

export interface ReaderWordExtra {
  gender?: string;
  volPage?: string;
  quote?: string;
  /** [arabic, meaning, count] */
  derivedForms?: [string, string, string][];
  /** [verse ref, surah name, arabic form] */
  occurrences?: [string, string, string][];
  /** [term, description] */
  relatedTerms?: [string, string][];
  arabicLexSources?: Record<'lisan' | 'maqayis' | 'mufradat', string>;
}

export interface ReaderReflection {
  author: string;
  initials: string;
  time: string;
  title: string;
  excerpt: string;
  tag: string;
  helpful: number;
}

export interface ReaderComparedEntry {
  id: string;
  arabicWord: string;
  root: string;
  transliteration: string;
  englishDefinition: string;
  classicalArabicText: string;
  englishTranslationOfClassical: string;
  quote: string;
}

export interface ReaderReciter {
  id: string;
  name: string;
  shortName: string;
  style: string;
  origin: string;
}
