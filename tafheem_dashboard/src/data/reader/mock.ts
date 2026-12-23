// Mock content ported from the reader mockup. Replace with a real data source (API/DB) later.
// Generated once from the HTML prototype; edit freely.
import type { ReaderWordEntry, ReaderWordExtra, ReaderReflection, ReaderComparedEntry, ReaderReciter, ReaderVerse } from './types';

export const WORD_ENTRIES: Record<string, ReaderWordEntry> = {
 "hamd": {
  "arabic": "ٱلْحَمْدُ",
  "root": "ح - م - د",
  "translit": "ḥ - m - d",
  "occCount": "68× in Qur'an",
  "meaning": "Expressing sincere praise, commendation, and reverence arising from voluntary goodness.",
  "etymology": "The root <em>Ḥā-Mīm-Dāl</em> indicates commendation, goodness, and the opposite of blame — praise offered freely with love and recognition.",
  "lexicon": "<em>He praised, eulogized, or commended him</em> — specifically for a voluntary good act, combining recognition of excellence with gratitude and reverence.",
  "arabicLex": "الْحَمْدُ: نَقِيضُ الذَّمِّ، وَهُوَ الثَّنَاءُ بِالْجَمِيلِ عَلَى جَمِيلٍ اخْتِيَارِيٍّ، وَيُقَالُ: حَمِدْتُ الرَّجُلَ إِذَا رَضِيتَ فِعْلَهُ وَأَثْنَيْتَ عَلَيْهِ.",
  "pos": "Noun (اسم)",
  "c": "Nominative (مرفوع)",
  "def": "Definite (معرفة)",
  "num": "Singular · Masculine"
 },
 "lillah": {
  "arabic": "لِلَّهِ",
  "root": "أ - ل - ه",
  "translit": "ʾ - l - h",
  "occCount": "2,699× in Qur'an",
  "meaning": "Belonging exclusively to Allah — the One worthy of worship, devotion, and ultimate trust.",
  "etymology": "The root <em>Hamzah-Lām-Hā</em> carries the sense of devotion, awe, and turning in refuge toward the Divine.",
  "lexicon": "<em>The Object of Adoration</em> — prefixed with the lām of exclusivity (لِـ), signifying that all true praise belongs to Him alone.",
  "arabicLex": "لِلَّهِ: اللَّامُ لِلِاسْتِحْقَاقِ وَالِاخْتِصَاصِ، أَيْ جَمِيعُ الْمَحَامِدِ مُسْتَحَقَّةٌ لِلَّهِ تَعَالَى وَحْدَهُ.",
  "pos": "Preposition + Proper Noun",
  "c": "Genitive (مجرور)",
  "def": "Definite Proper Name",
  "num": "Singular"
 },
 "rabb": {
  "arabic": "رَبِّ",
  "root": "ر - ب - ب",
  "translit": "r - b - b",
  "occCount": "980× in Qur'an",
  "meaning": "Lord, Nurturer, Sustainer, and Caretaker who brings things from stage to stage toward completion.",
  "etymology": "The root <em>Rā-Bā-Bā</em> denotes mastery, nurturing growth, and continuous care and upbringing.",
  "lexicon": "<em>Owner, Master, and Sustainer</em> — not merely a distant ruler, but one who actively nurtures and cares for all creation.",
  "arabicLex": "الرَّبُّ: الْمَالِكُ وَالسَّيِّدُ وَالْمُرَبِّي وَالْمُصْلِحُ، يُقَالُ رَبَّ الصَّبِيَّ إِذَا رَبَّاهُ وَأَحْسَنَ الْقِيَامَ عَلَيْهِ.",
  "pos": "Noun (اسم)",
  "c": "Genitive (مجرور)",
  "def": "Construct (مضاف)",
  "num": "Singular · Masculine"
 },
 "alamin": {
  "arabic": "ٱلْعَـٰلَمِينَ",
  "root": "ع - ل - م",
  "translit": "ʿ - l - m",
  "occCount": "73× in Qur'an",
  "meaning": "All worlds, realms, and creations — everything that serves as a sign pointing to its Creator.",
  "etymology": "Derived from <em>ʿAyn-Lām-Mīm</em> (knowledge and sign), because every realm of creation is a clear sign of the Creator.",
  "lexicon": "<em>Worlds, realms of beings</em> — encompassing humanity, angels, nature, and every known and unseen domain.",
  "arabicLex": "الْعَالَمُونَ: جَمْعُ عَالَمٍ، وَهُوَ كُلُّ مَا سِوَى اللَّهِ تَعَالَى مِنَ الْمَخْلُوقَاتِ لِأَنَّهُ عَلَمٌ عَلَى خَالِقِهِ.",
  "pos": "Plural Noun",
  "c": "Genitive (مجرور بالياء)",
  "def": "Definite (معرفة)",
  "num": "Sound Masculine Plural"
 },
 "rahman": {
  "arabic": "ٱلرَّحْمَـٰنِ",
  "root": "ر - ح - م",
  "translit": "r - ḥ - m",
  "occCount": "57× in Qur'an",
  "meaning": "Overwhelming, all-encompassing mercy that embraces every creature without exception.",
  "etymology": "From <em>Rā-Ḥā-Mīm</em>, linked to the womb (<em>raḥim</em>) — tenderness, care, and protective compassion.",
  "lexicon": "<em>The Entirely Merciful</em> — intensive pattern (فَعْلَان) expressing vast, immediate, universal mercy.",
  "arabicLex": "الرَّحْمَـٰنُ: ذُو الرَّحْمَةِ الشَّامِلَةِ الَّتِي وَسِعَتْ كُلَّ شَيْءٍ فِي الدُّنْيَا.",
  "pos": "Intensive Adjective",
  "c": "Genitive (مجرور)",
  "def": "Definite (معرفة)",
  "num": "Singular · Masculine"
 },
 "rahim": {
  "arabic": "ٱلرَّحِيمِ",
  "root": "ر - ح - م",
  "translit": "r - ḥ - m",
  "occCount": "115× in Qur'an",
  "meaning": "Constant, enduring, and intimate mercy bestowed upon those who turn toward Him.",
  "etymology": "Shares the root <em>Rā-Ḥā-Mīm</em>, emphasizing permanence and ongoing compassion.",
  "lexicon": "<em>The Especially Merciful</em> — pattern (فَعِيل) indicating a permanent, unbroken attribute of mercy.",
  "arabicLex": "الرَّحِيمُ: صِفَةٌ مُشَبَّهَةٌ تَدُلُّ عَلَى ثُبُوتِ الرَّحْمَةِ وَدَوَامِهَا.",
  "pos": "Adjective (صفة)",
  "c": "Genitive (مجرور)",
  "def": "Definite (معرفة)",
  "num": "Singular · Masculine"
 },
 "malik": {
  "arabic": "مَـٰلِكِ",
  "root": "م - ل - ك",
  "translit": "m - l - k",
  "occCount": "206× in Qur'an",
  "meaning": "True Owner and Sovereign with complete authority over the Day of Accountability.",
  "etymology": "From <em>Mīm-Lām-Kāf</em>, signifying rightful possession, command, and sovereignty.",
  "lexicon": "<em>Owner, Possessor, King</em> — holding undisputed authority when all earthly claims fall away.",
  "arabicLex": "الْمَالِكُ: الَّذِي لَهُ التَّصَرُّفُ التَّامُّ وَالْمُلْكُ الْحَقِيقِيُّ فِي يَوْمِ الْجَزَاءِ.",
  "pos": "Active Participle",
  "c": "Genitive (مجرور)",
  "def": "Construct (مضاف)",
  "num": "Singular · Masculine"
 },
 "iyyaka": {
  "arabic": "إِيَّاكَ",
  "root": "Pronoun",
  "translit": "iyyāka",
  "occCount": "24× in Qur'an",
  "meaning": "You alone — fronted object pronoun placing total focus and exclusivity on Allah.",
  "etymology": "Detached accusative pronoun fronted before the verb for rhetorical exclusivity (حصر).",
  "lexicon": "<em>Thee alone</em> — shifting the surah from third-person praise into direct second-person conversation.",
  "arabicLex": "إِيَّاكَ: ضَمِيرُ نَصْبٍ مُنْفَصِلٌ قُدِّمَ لِإِفَادَةِ الْقَصْرِ وَالِاخْتِصَاصِ.",
  "pos": "Detached Pronoun",
  "c": "Accusative (في محل نصب)",
  "def": "Definite",
  "num": "2nd Person · Singular"
 },
 "ihdina": {
  "arabic": "ٱهْدِنَا",
  "root": "ه - د - ي",
  "translit": "h - d - y",
  "occCount": "316× in Qur'an",
  "meaning": "Guide us gently, show us the way, and keep us steady along it.",
  "etymology": "From <em>Hā-Dāl-Yā</em>, also related to <em>hadiyyah</em> (a gift) — guidance is a gracious gift.",
  "lexicon": "<em>Guide us</em> — imperative verb of supplication asking both for clarity and steadfastness.",
  "arabicLex": "اهْدِنَا: أَرْشِدْنَا وَوَفِّقْنَا وَثَبِّتْنَا عَلَى طَرِيقِ الْحَقِّ.",
  "pos": "Imperative Verb + Pronoun",
  "c": "Jussive / Built",
  "def": "Transitive",
  "num": "Plural Recipient (نا)"
 },
 "sirat": {
  "arabic": "ٱلصِّرَٰطَ",
  "root": "ص - ر - ط",
  "translit": "ṣ - r - ṭ",
  "occCount": "45× in Qur'an",
  "meaning": "A wide, clear, unmistakable highway that leads directly to its destination.",
  "etymology": "From <em>Ṣād-Rā-Ṭā</em>, meaning a broad, well-trodden road impossible to miss.",
  "lexicon": "<em>The Path</em> — always singular in the Qur’an, representing one unified way of truth.",
  "arabicLex": "الصِّرَاطُ: الطَّرِيقُ الْوَاضِحُ الْمُسْتَقِيمُ الَّذِي لَا اعْوِجَاجَ فِيهِ.",
  "pos": "Noun (اسم)",
  "c": "Accusative (منصوب)",
  "def": "Definite (معرفة)",
  "num": "Singular · Masculine"
 },
 "bism": {
  "arabic": "بِسْمِ",
  "root": "س - م - و",
  "translit": "s - m - w",
  "occCount": "39× in Qur'an",
  "meaning": "In the name of — beginning an act with awareness, blessing, and reliance upon Allah.",
  "etymology": "From <em>Sīn-Mīm-Wāw</em>, meaning elevation and a distinguishing mark or name by which something is known.",
  "lexicon": "<em>In the name of</em> — the prefixed <em>bāʾ</em> conveys accompaniment and seeking help.",
  "arabicLex": "الِاسْمُ: مَا يُعْرَفُ بِهِ الشَّيْءُ وَيُرْفَعُ بِهِ ذِكْرُهُ، وَالْبَاءُ لِلِاسْتِعَانَةِ وَالتَّبَرُّكِ.",
  "pos": "Preposition + Noun",
  "c": "Genitive (مجرور)",
  "def": "Construct (مضاف)",
  "num": "Singular",
  "gender": "Masculine"
 },
 "allah": {
  "arabic": "ٱللَّهِ",
  "root": "أ - ل - ه",
  "translit": "ʾ - l - h",
  "occCount": "2,699× in Qur'an",
  "meaning": "Allah — the proper name of the One True God, worthy of all worship and devotion.",
  "etymology": "From <em>Hamzah-Lām-Hā</em>, expressing awe, devotion, and turning in refuge.",
  "lexicon": "<em>Allah</em> — the supreme proper name encompassing all attributes of perfection.",
  "arabicLex": "اللَّهُ: عَلَمٌ عَلَى الذَّاتِ الْوَاجِبِ الْوُجُودِ الْمُسْتَحِقِّ لِجَمِيعِ الْمَحَامِدِ.",
  "pos": "Proper Noun",
  "c": "Genitive (مجرور)",
  "def": "Definite Proper Name",
  "num": "Singular",
  "gender": "Unique"
 },
 "yawm": {
  "arabic": "يَوْمِ",
  "root": "ي - و - م",
  "translit": "y - w - m",
  "occCount": "475× in Qur'an",
  "meaning": "Day, era, or momentous period of time — here referring to the Day of Judgment.",
  "etymology": "From <em>Yā-Wāw-Mīm</em>, denoting a span of time from dawn to dusk or a decisive epoch.",
  "lexicon": "<em>Day</em> — paired with <em>ad-Dīn</em> to signify the appointed Day when every deed is weighed.",
  "arabicLex": "الْيَوْمُ: الْمُدَّةُ الزَّمَنِيَّةُ، وَيُطْلَقُ عَلَى الْوَقْتِ الْعَظِيمِ كَيَوْمِ الْقِيَامَةِ.",
  "pos": "Noun (اسم)",
  "c": "Genitive (مجرور)",
  "def": "Construct (مضاف)",
  "num": "Singular",
  "gender": "Masculine"
 },
 "din": {
  "arabic": "ٱلدِّينِ",
  "root": "د - ي - ن",
  "translit": "d - y - n",
  "occCount": "92× in Qur'an",
  "meaning": "Recompense, accountability, and fair requital — also obedience and way of life.",
  "etymology": "From <em>Dāl-Yā-Nūn</em>, meaning requital, debt, and answering for what one owes.",
  "lexicon": "<em>Recompense / Judgment</em> — every soul receiving exact justice and mercy on the Final Day.",
  "arabicLex": "الدِّينُ: الْجَزَاءُ وَالْحِسَابُ، يُقَالُ: دِنْتُهُ بِفِعْلِهِ أَيْ جَازَيْتُهُ بِهِ.",
  "pos": "Noun (اسم)",
  "c": "Genitive (مجرور)",
  "def": "Definite (معرفة)",
  "num": "Singular",
  "gender": "Masculine"
 },
 "nabud": {
  "arabic": "نَعْبُدُ",
  "root": "ع - ب - د",
  "translit": "ʿ - b - d",
  "occCount": "275× in Qur'an",
  "meaning": "We worship, serve, and submit with love, humility, and devotion.",
  "etymology": "From <em>ʿAyn-Bā-Dāl</em>, meaning willing servitude, humility, and a well-trodden path.",
  "lexicon": "<em>We worship</em> — present-tense plural expressing ongoing, communal devotion.",
  "arabicLex": "نَعْبُدُ: نَتَذَلَّلُ وَنَخْضَعُ لِلَّهِ وَحْدَهُ بِالطَّاعَةِ وَالْمَحَبَّةِ.",
  "pos": "Imperfect Verb (مضارع)",
  "c": "Indicative (مرفوع)",
  "def": "Form I · Active",
  "num": "1st Person Plural",
  "gender": "Common"
 },
 "nastain": {
  "arabic": "وَإِيَّاكَ نَسْتَعِينُ",
  "root": "ع - و - ن",
  "translit": "ʿ - w - n",
  "occCount": "11× in Qur'an",
  "meaning": "And You alone we ask for help, strength, and support in every matter.",
  "etymology": "From <em>ʿAyn-Wāw-Nūn</em> (aid and support) in Form X (<em>istifʿāl</em>), meaning earnestly seeking help.",
  "lexicon": "<em>We seek help</em> — Form X emphasizes human need and turning solely to Allah for aid.",
  "arabicLex": "نَسْتَعِينُ: نَطْلُبُ الْعَوْنَ وَالتَّوْفِيقَ مِنْكَ وَحْدَكَ فِي كُلِّ أَمْرٍ.",
  "pos": "Imperfect Verb (مضارع)",
  "c": "Indicative (مرفوع)",
  "def": "Form X · Active",
  "num": "1st Person Plural",
  "gender": "Common"
 },
 "mustaqim": {
  "arabic": "ٱلْمُسْتَقِيمَ",
  "root": "ق - و - م",
  "translit": "q - w - m",
  "occCount": "45× in Qur'an",
  "meaning": "Straight, upright, balanced, and free of crookedness or excess.",
  "etymology": "From <em>Qāf-Wāw-Mīm</em> (standing upright and firm) in Form X active participle.",
  "lexicon": "<em>The Straight</em> — steady, balanced, and leading directly to its goal without deviation.",
  "arabicLex": "الْمُسْتَقِيمُ: الْمُعْتَدِلُ الَّذِي لَا مَيْلَ فِيهِ وَلَا انْحِرَافَ عَنِ الْحَقِّ.",
  "pos": "Active Participle",
  "c": "Accusative (منصوب)",
  "def": "Definite (معرفة)",
  "num": "Singular",
  "gender": "Masculine"
 },
 "anamt": {
  "arabic": "ٱلَّذِينَ أَنْعَمْتَ عَلَيْهِمْ",
  "root": "ن - ع - م",
  "translit": "n - ʿ - m",
  "occCount": "140× in Qur'an",
  "meaning": "Those upon whom You have bestowed grace, guidance, and lasting blessing.",
  "etymology": "From <em>Nūn-ʿAyn-Mīm</em>, meaning ease, favor, and abundant blessing.",
  "lexicon": "<em>You bestowed favor</em> — Form IV verb attributing every spiritual and worldly grace to Allah.",
  "arabicLex": "أَنْعَمْتَ: أَفَضْتَ عَلَيْهِمْ نِعْمَةَ الْهِدَايَةِ وَالثَّبَاتِ وَالْإِيمَانِ.",
  "pos": "Relative Pronoun + Verb",
  "c": "Form IV Perfect",
  "def": "Definite Clause",
  "num": "2nd Person · Plural",
  "gender": "Masculine Plural"
 },
 "ghayr": {
  "arabic": "غَيْرِ ٱلْمَغْضُوبِ عَلَيْهِمْ وَلَا ٱلضَّآلِّينَ",
  "root": "غ - ي - ر / ض - ل - ل",
  "translit": "gh - y - r",
  "occCount": "154× in Qur'an",
  "meaning": "Not of those who incurred wrath nor of those who went astray from the path.",
  "etymology": "<em>Ghayr</em> marks exclusion/contrast; <em>ḍāllīn</em> comes from <em>Ḍād-Lām-Lām</em> (losing the way).",
  "lexicon": "<em>Not those… nor those astray</em> — contrasting willful rejection and heedless wandering.",
  "arabicLex": "غَيْرِ: أَدَاةُ اسْتِثْنَاءٍ وَنَفْيٍ لِمَا بَعْدَهَا عَنِ الصِّرَاطِ الْمُسْتَقِيمِ.",
  "pos": "Noun of Exclusion + Participles",
  "c": "Genitive (مجرور)",
  "def": "Construct (مضاف)",
  "num": "Plural Clause",
  "gender": "Masculine Plural"
 }
};
export const WORD_EXTRAS: Record<string, ReaderWordExtra> = {
 "hamd": {
  "gender": "Masculine",
  "volPage": "Vol. 2 · p. 638",
  "quote": "“Ḥamd is broader than shukr in its object, for it responds to both intrinsic perfection and received favor.”",
  "derivedForms": [
   [
    "ٱلْحَمْدُ",
    "Praise",
    "43×"
   ],
   [
    "حَمِيدٌ",
    "All-Praiseworthy",
    "17×"
   ],
   [
    "أَحْمَدُ",
    "Most praised",
    "1×"
   ],
   [
    "مَحْمُودًا",
    "Station of praise",
    "1×"
   ]
  ],
  "occurrences": [
   [
    "1:2",
    "Al-Fātihah",
    "ٱلْحَمْدُ"
   ],
   [
    "2:30",
    "Al-Baqarah",
    "بِحَمْدِكَ"
   ],
   [
    "6:1",
    "Al-An'am",
    "ٱلْحَمْدُ"
   ],
   [
    "14:8",
    "Ibrāhīm",
    "غَنِيٌّ حَمِيدٌ"
   ],
   [
    "17:79",
    "Al-Isrā'",
    "مَقَامًا مَّحْمُودًا"
   ]
  ],
  "relatedTerms": [
   [
    "الشُّكْر · Ash-Shukr",
    "Gratitude directed specifically toward a received favor or blessing, expressed with heart, tongue, and action."
   ],
   [
    "المَدْح · Al-Madh",
    "General commendation that can apply to both voluntary virtues and involuntary traits, unlike ḥamd."
   ],
   [
    "الثَّنَاء · Ath-Thana'",
    "Repeated, elevated praise spoken openly—often paired with reciting virtues in sequence."
   ]
  ],
  "arabicLexSources": {
   "lisan": "الْحَمْدُ: نَقِيضُ الذَّمِّ، وَهُوَ الثَّنَاءُ بِالْجَمِيلِ عَلَى جَمِيلٍ اخْتِيَارِيٍّ، وَيُقَالُ: حَمِدْتُ الرَّجُلَ إِذَا رَضِيتَ فِعْلَهُ وَأَثْنَيْتَ عَلَيْهِ.",
   "maqayis": "الحاء والميم والدال أصلٌ واحدٌ يدلُّ على خلاف الذَّمِّ، وهو الثناء على الشيء بما فيه من الفضائل والمحاسن.",
   "mufradat": "الحمدُ أعمُّ من الشكر؛ لأنَّ الشكر يكون على النِّعمة خاصَّةً، والحمدُ يكون على النِّعمة وعلى الكمال الذاتي."
  }
 },
 "rahman": {
  "gender": "Masculine",
  "volPage": "Vol. 3 · p. 1056",
  "quote": "“Ar-Raḥmān is exclusive to Allah and expresses mercy overflowing across all creation.”",
  "derivedForms": [
   [
    "ٱلرَّحْمَـٰنُ",
    "The Entirely Merciful",
    "57×"
   ],
   [
    "ٱلرَّحِيمُ",
    "The Especially Merciful",
    "115×"
   ],
   [
    "رَحْمَةً",
    "Mercy",
    "79×"
   ],
   [
    "أَرْحَمُ",
    "Most Merciful",
    "4×"
   ]
  ],
  "occurrences": [
   [
    "1:1",
    "Al-Fātihah",
    "ٱلرَّحْمَـٰنِ"
   ],
   [
    "1:3",
    "Al-Fātihah",
    "ٱلرَّحْمَـٰنِ"
   ],
   [
    "2:163",
    "Al-Baqarah",
    "ٱلرَّحْمَـٰنُ"
   ],
   [
    "55:1",
    "Ar-Raḥmān",
    "ٱلرَّحْمَـٰنُ"
   ]
  ],
  "relatedTerms": [
   [
    "ٱلرَّحِيم · Ar-Raḥīm",
    "Permanent, enduring mercy especially bestowed upon believers."
   ],
   [
    "ٱلرَّأْفَة · Ar-Ra'fah",
    "Gentle, tender compassion that wards off harm."
   ]
  ]
 },
 "rahim": {
  "gender": "Masculine",
  "volPage": "Vol. 3 · p. 1056",
  "quote": "“The pattern faʿīl signifies an abiding, constant attribute of mercy.”",
  "derivedForms": [
   [
    "ٱلرَّحِيمُ",
    "The Especially Merciful",
    "115×"
   ],
   [
    "ٱلرَّحْمَـٰنُ",
    "The Entirely Merciful",
    "57×"
   ],
   [
    "رَحْمَتِي",
    "My Mercy",
    "5×"
   ]
  ],
  "occurrences": [
   [
    "1:1",
    "Al-Fātihah",
    "ٱلرَّحِيمِ"
   ],
   [
    "1:3",
    "Al-Fātihah",
    "ٱلرَّحِيمِ"
   ],
   [
    "2:37",
    "Al-Baqarah",
    "ٱلتَّوَّابُ ٱلرَّحِيمُ"
   ]
  ],
  "relatedTerms": [
   [
    "ٱلرَّحْمَـٰن · Ar-Raḥmān",
    "Vast, immediate mercy encompassing all creation."
   ],
   [
    "ٱلْوَدُود · Al-Wadūd",
    "The Most Loving, whose mercy is paired with active affection."
   ]
  ]
 },
 "rabb": {
  "gender": "Masculine",
  "volPage": "Vol. 3 · p. 1003",
  "quote": "“Rabb combines ownership with patient nurturing—raising creation step by step.”",
  "derivedForms": [
   [
    "رَبِّ",
    "Lord / Sustainer",
    "980×"
   ],
   [
    "رَبَّنَا",
    "Our Lord",
    "128×"
   ],
   [
    "رَبَّانِيِّينَ",
    "People of Rabb",
    "3×"
   ]
  ],
  "occurrences": [
   [
    "1:2",
    "Al-Fātihah",
    "رَبِّ ٱلْعَـٰلَمِينَ"
   ],
   [
    "2:21",
    "Al-Baqarah",
    "رَبَّكُمُ"
   ],
   [
    "114:1",
    "An-Nās",
    "بِرَبِّ ٱلنَّاسِ"
   ]
  ],
  "relatedTerms": [
   [
    "ٱلْمَلِك · Al-Malik",
    "Focuses on sovereign authority and rule."
   ],
   [
    "ٱلرَّزَّاق · Ar-Razzāq",
    "Focuses on continuous provision and sustenance."
   ]
  ]
 }
};
export const REFLECTIONS: Record<string, ReaderReflection[]> = {
 "1:1": [
  {
   "author": "Amina K.",
   "initials": "AK",
   "time": "2 days ago",
   "title": "Beginning Every Step with Mercy",
   "excerpt": "Starting with Bismillah reframes ordinary work into an intentional act anchored in mercy rather than haste.",
   "tag": "Daily Practice",
   "helpful": 19
  },
  {
   "author": "Tariq M.",
   "initials": "TM",
   "time": "5 days ago",
   "title": "Two Dimensions of Raḥmah",
   "excerpt": "Notice how Ar-Raḥmān captures immediate, sweeping mercy while Ar-Raḥīm promises mercy that endures.",
   "tag": "Linguistics",
   "helpful": 14
  },
  {
   "author": "Layla H.",
   "initials": "LH",
   "time": "1 week ago",
   "title": "Why the Bāʾ Comes First",
   "excerpt": "The preposition bi- suggests accompaniment—acting with and through divine help, not solely on our own strength.",
   "tag": "Reflection",
   "helpful": 11
  }
 ],
 "1:2": [
  {
   "author": "Amina K.",
   "initials": "AK",
   "time": "1 day ago",
   "title": "Al-Ḥamd vs. Ash-Shukr in Hard Seasons",
   "excerpt": "Gratitude (shukr) responds to gifts we can see, while al-ḥamd honors who Allah is even before circumstances settle.",
   "tag": "Linguistics",
   "helpful": 32
  },
  {
   "author": "Omar S.",
   "initials": "OS",
   "time": "3 days ago",
   "title": "Rabb as Nurturer, Not Distant Ruler",
   "excerpt": "Thinking of Rabb through tarbiyah—patiently raising and guiding creation—changes how I read every verse that follows.",
   "tag": "Meaning",
   "helpful": 24
  },
  {
   "author": "Layla H.",
   "initials": "LH",
   "time": "6 days ago",
   "title": "Praise Before Any Request",
   "excerpt": "Al-Fātihah teaches us to begin prayer with praise and recognition before asking for guidance in verse 6.",
   "tag": "Daily Practice",
   "helpful": 18
  },
  {
   "author": "Yusuf R.",
   "initials": "YR",
   "time": "2 weeks ago",
   "title": "The Scope of Al-‘Ālamīn",
   "excerpt": "Every realm—seen and unseen—shares the same Sustainer, reminding us we never stand outside His care.",
   "tag": "Contemplation",
   "helpful": 15
  }
 ],
 "1:3": [
  {
   "author": "Tariq M.",
   "initials": "TM",
   "time": "4 days ago",
   "title": "Mercy Repeated Twice",
   "excerpt": "Right after hearing Rabb al-‘Ālamīn, we are reminded twice of mercy—so awe never turns into despair.",
   "tag": "Structure",
   "helpful": 21
  },
  {
   "author": "Nadia B.",
   "initials": "NB",
   "time": "1 week ago",
   "title": "Carrying Mercy Into Speech",
   "excerpt": "Repeating Ar-Raḥmān Ar-Raḥīm in every prayer nudges us to bring gentleness into our own conversations.",
   "tag": "Daily Practice",
   "helpful": 13
  }
 ],
 "1:4": [
  {
   "author": "Omar S.",
   "initials": "OS",
   "time": "3 days ago",
   "title": "Accountability Paired With Mercy",
   "excerpt": "Verse 4 follows verse 3 directly: justice on Yawm ad-Dīn belongs to the Most Merciful.",
   "tag": "Balance",
   "helpful": 17
  },
  {
   "author": "Yusuf R.",
   "initials": "YR",
   "time": "1 week ago",
   "title": "Perspective for Daily Choices",
   "excerpt": "Remembering who owns the Day of Recompense puts small daily worries back in proportion.",
   "tag": "Daily Practice",
   "helpful": 12
  }
 ],
 "1:5": [
  {
   "author": "Layla H.",
   "initials": "LH",
   "time": "2 days ago",
   "title": "The Shift to \"You\"",
   "excerpt": "After three verses of speaking about Allah, verse 5 turns directly to Him: Iyyāka na‘budu—a sudden closeness.",
   "tag": "Rhetoric",
   "helpful": 29
  },
  {
   "author": "Amina K.",
   "initials": "AK",
   "time": "5 days ago",
   "title": "Worship First, Help Second",
   "excerpt": "Asking for help right after declaring worship keeps effort humble and dependence sincere.",
   "tag": "Daily Practice",
   "helpful": 22
  }
 ],
 "1:6": [
  {
   "author": "Nadia B.",
   "initials": "NB",
   "time": "2 days ago",
   "title": "Why We Ask for Guidance Every Day",
   "excerpt": "Guidance is not a one-time checkbox; it is clarity for today’s decisions and steadiness when things feel unclear.",
   "tag": "Daily Practice",
   "helpful": 25
  },
  {
   "author": "Tariq M.",
   "initials": "TM",
   "time": "1 week ago",
   "title": "Why \"Us\" Instead of \"Me\"",
   "excerpt": "Even when praying alone, we say ihdinā—asking for guidance together as a community.",
   "tag": "Community",
   "helpful": 19
  }
 ],
 "1:7": [
  {
   "author": "Yusuf R.",
   "initials": "YR",
   "time": "4 days ago",
   "title": "Learning From Those Who Walked Before",
   "excerpt": "The straight path is not abstract; it has real examples of people who lived with sincerity and gratitude.",
   "tag": "History",
   "helpful": 16
  },
  {
   "author": "Omar S.",
   "initials": "OS",
   "time": "1 week ago",
   "title": "Knowledge Coupled With Action",
   "excerpt": "The closing contrast reminds us that knowing right from wrong needs action, and action needs sound knowledge.",
   "tag": "Reflection",
   "helpful": 14
  }
 ]
};
export const TRANSLATIONS: Record<string, Record<string, string>> = {
 "Saheeh International": {
  "1:1": "In the name of Allah, the Entirely Merciful, the Especially Merciful.",
  "1:2": "All praise is due to Allah, Lord of the worlds —",
  "1:3": "The Entirely Merciful, the Especially Merciful,",
  "1:4": "Sovereign of the Day of Recompense.",
  "1:5": "It is You we worship and You we ask for help.",
  "1:6": "Guide us to the straight path —",
  "1:7": "The path of those upon whom You have bestowed favor, not of those who have evoked [Your] anger or of those who are astray."
 },
 "Dr. Mustafa Khattab": {
  "1:1": "In the Name of Allah—the Most Compassionate, Most Merciful.",
  "1:2": "All praise is for Allah—Lord of all worlds,",
  "1:3": "the Most Compassionate, Most Merciful,",
  "1:4": "Master of the Day of Judgment.",
  "1:5": "You alone we worship and You alone we ask for help.",
  "1:6": "Guide us along the Straight Path,",
  "1:7": "the Path of those You have blessed—not those You are displeased with, or those who are astray."
 },
 "Yusuf Ali": {
  "1:1": "In the name of Allah, Most Gracious, Most Merciful.",
  "1:2": "Praise be to Allah, the Cherisher and Sustainer of the worlds;",
  "1:3": "Most Gracious, Most Merciful;",
  "1:4": "Master of the Day of Judgment.",
  "1:5": "Thee do we worship, and Thine aid we seek.",
  "1:6": "Show us the straight way,",
  "1:7": "The way of those on whom Thou hast bestowed Thy Grace, those whose (portion) is not wrath, and who go not astray."
 },
 "Abdel Haleem": {
  "1:1": "In the name of God, the Lord of Mercy, the Giver of Mercy!",
  "1:2": "Praise belongs to God, Lord of the Worlds,",
  "1:3": "the Lord of Mercy, the Giver of Mercy,",
  "1:4": "Master of the Day of Judgement.",
  "1:5": "It is You we worship; it is You we ask for help.",
  "1:6": "Guide us to the straight path:",
  "1:7": "the path of those You have blessed, those who incur no anger and who have not gone astray."
 },
 "Fadel Soliman (Bridges)": {
  "1:1": "In the name of Allah, the All-Merciful, the Ever-Merciful.",
  "1:2": "All praise be to Allah, Lord of all realms—",
  "1:3": "the All-Merciful, the Ever-Merciful,",
  "1:4": "Master of the Day of Recompense.",
  "1:5": "You alone we worship, and You alone we ask for help.",
  "1:6": "Guide us to the straight path—",
  "1:7": "the path of those whom You have blessed, not those who incurred Your wrath nor those who went astray."
 },
 "Taqi Usmani": {
  "1:1": "With the name of Allah, the All-Merciful, the Very-Merciful.",
  "1:2": "Praise belongs to Allah, the Lord of all the worlds,",
  "1:3": "the All-Merciful, the Very-Merciful,",
  "1:4": "the Master of the Day of Requital.",
  "1:5": "You alone do we worship, and from You alone do we seek help.",
  "1:6": "Take us on the straight path,",
  "1:7": "the path of those on whom You have bestowed Your grace, not of those who have incurred Your wrath, nor of those who have gone astray."
 },
 "Maududi": {
  "1:1": "In the name of Allah, the Merciful, the Compassionate.",
  "1:2": "Praise be to Allah, the Lord of the entire universe.",
  "1:3": "The Merciful, the Compassionate.",
  "1:4": "The Master of the Day of Recompense.",
  "1:5": "You alone do we worship, and You alone do we turn for help.",
  "1:6": "Direct us on to the Straight Way,",
  "1:7": "the way of those whom You have favoured, who did not incur Your wrath, who are not astray."
 },
 "Pickthall": {
  "1:1": "In the name of Allah, the Beneficent, the Merciful.",
  "1:2": "Praise be to Allah, Lord of the Worlds,",
  "1:3": "The Beneficent, the Merciful.",
  "1:4": "Master of the Day of Judgment,",
  "1:5": "Thee (alone) we worship; Thee (alone) we ask for help.",
  "1:6": "Show us the straight path,",
  "1:7": "The path of those whom Thou hast favoured; Not (the path) of those who earn Thine anger nor of those who go astray."
 }
};
export const COMPARED_ENTRIES: Record<string, ReaderComparedEntry> = {
 "shukr": {
  "id": "shukr",
  "arabicWord": "الشُّكْرُ",
  "root": "ش - ك - ر",
  "transliteration": "Ash-Shukr",
  "englishDefinition": "Gratitude, acknowledgment of beneficence, or praise rendered specifically in return for a favor or gift received.",
  "classicalArabicText": "الشُّكْرُ: مَعْرِفَةُ الإِحْسَانِ وَنَشْرُهُ، وَالثَّنَاءُ عَلَى الْمُحْسِنِ بِمَا أَوْلَاكَ مِنْ مَعْرُوفٍ؛ وَهُوَ أَقَصُّ مَوْرِدًا مِنَ الْحَمْدِ لِأَنَّهُ لَا يَكُونُ إِلَّا فِي مُقَابَلَةِ نِعْمَةٍ.",
  "englishTranslationOfClassical": "“Ash-Shukr: Recognition of beneficence and spreading it, offering praise to the benefactor for a kindness conferred. It is narrower in scope than al-Ḥamd because it exists exclusively in reciprocation of an experienced favor.”",
  "quote": "“Ash-Shukr is bound to received bounty, while Al-Ḥamd encompasses both the bounty received and the transcendent intrinsic perfection of the Sovereign.”"
 },
 "madh": {
  "id": "madh",
  "arabicWord": "المَدْحُ",
  "root": "م - د - ح",
  "transliteration": "Al-Madh",
  "englishDefinition": "General praise, commendation, or eulogy uttered for beauty or excellence, whether voluntary or involuntary in origin.",
  "classicalArabicText": "المَدْحُ: الثَّنَاءُ بِالْجَمِيلِ عَلَى الْجَمِيلِ مُطْلَقًا، سَوَاءٌ كَانَ اخْتِيَارِيًّا كَالْكَرَمِ وَالشَّجَاعَةِ، أَوْ غَيْرَ اخْتِيَارِيٍّ كَصَبَاحَةِ الْوَجْهِ وَطُولِ الْقَامَةِ.",
  "englishTranslationOfClassical": "“Al-Madh: Commendation of beauty upon that which is beautiful unconditionally, whether deliberate (such as generosity and valor) or non-deliberate (such as radiant facial beauty or natural stature).”",
  "quote": "“One may utter madḥ for a lustrous gemstone or a majestic peak, but ḥamd is reserved solely for conscious, voluntary moral perfection.”"
 },
 "thana": {
  "id": "thana",
  "arabicWord": "الثَّنَاءُ",
  "root": "ث - ن - ي",
  "transliteration": "Ath-Thana'",
  "englishDefinition": "Reiteration and doubling of commendation; sequential enumeration of praiseworthy attributes and fold upon fold of praise.",
  "classicalArabicText": "الثَّنَاءُ: مَأْخُوذٌ مِنْ ثَنَيْتُ الشَّيْءَ إِذَا عَطَفْتَهُ وَطَوَيْتَهُ، وَهُوَ تَكْرِيرُ الْحَمْدِ وَذِكْرُ أَوْصَافِ الْكَمَالِ شَيْئًا بَعْدَ شَيْءٍ.",
  "englishTranslationOfClassical": "“Ath-Thanā’: Derived from folding or doubling an object, signifying the reiteration of praise and reciting attributes of perfection successively one after another.”",
  "quote": "“When the servant recites al-Ḥamdu lillāh followed by ar-Raḥmānir-Raḥīm, the Lord declares: ‘athnā ‘alayya ‘abdī’ (My servant has multiplied praise upon Me).”"
 }
};
export const RECITERS: ReaderReciter[] = [
 {
  "id": "alafasy",
  "name": "Mishary Rashid Alafasy",
  "shortName": "Mishary Alafasy",
  "style": "Murattal",
  "origin": "Kuwait"
 },
 {
  "id": "abdulbasit",
  "name": "Abdul Basit 'Abdus Samad",
  "shortName": "Abdul Basit",
  "style": "Murattal",
  "origin": "Egypt"
 },
 {
  "id": "husary",
  "name": "Mahmoud Khalil Al-Husary",
  "shortName": "Al-Husary",
  "style": "Murattal · Hafs",
  "origin": "Egypt"
 },
 {
  "id": "muaiqly",
  "name": "Maher Al-Muaiqly",
  "shortName": "Al-Muaiqly",
  "style": "Murattal",
  "origin": "Saudi Arabia"
 },
 {
  "id": "ghamdi",
  "name": "Saad Al-Ghamdi",
  "shortName": "Saad Al-Ghamdi",
  "style": "Murattal",
  "origin": "Saudi Arabia"
 },
 {
  "id": "minshawi",
  "name": "Muhammad Siddiq Al-Minshawi",
  "shortName": "Al-Minshawi",
  "style": "Mujawwad",
  "origin": "Egypt"
 },
 {
  "id": "dosari",
  "name": "Yasser Al-Dosari",
  "shortName": "Yasser Al-Dosari",
  "style": "Murattal",
  "origin": "Saudi Arabia"
 }
];
export const MOCK_VERSES: Record<number, ReaderVerse[]> = {
 "1": [
  {
   "key": "1:1",
   "ayah": 1,
   "words": [
    {
     "ar": "بِسْمِ",
     "translit": "bismi",
     "gloss": "In the name",
     "id": "bism"
    },
    {
     "ar": "ٱللَّهِ",
     "translit": "allāhi",
     "gloss": "of Allah",
     "id": "allah"
    },
    {
     "ar": "ٱلرَّحْمَـٰنِ",
     "translit": "ar-raḥmāni",
     "gloss": "the Most Gracious",
     "id": "rahman"
    },
    {
     "ar": "ٱلرَّحِيمِ",
     "translit": "ar-raḥīmi",
     "gloss": "the Most Merciful",
     "id": "rahim"
    }
   ],
   "translation": "In the name of Allah, the Entirely Merciful, the Especially Merciful."
  },
  {
   "key": "1:2",
   "ayah": 2,
   "words": [
    {
     "ar": "ٱلْحَمْدُ",
     "translit": "al-ḥamdu",
     "gloss": "All praise",
     "id": "hamd"
    },
    {
     "ar": "لِلَّهِ",
     "translit": "lillāhi",
     "gloss": "is for Allah",
     "id": "lillah"
    },
    {
     "ar": "رَبِّ",
     "translit": "rabbi",
     "gloss": "Lord",
     "id": "rabb"
    },
    {
     "ar": "ٱلْعَـٰلَمِينَ",
     "translit": "al-ʿālamīn",
     "gloss": "of the worlds",
     "id": "alamin"
    }
   ],
   "translation": "All praise is due to Allah, Lord of the worlds —"
  },
  {
   "key": "1:3",
   "ayah": 3,
   "words": [
    {
     "ar": "ٱلرَّحْمَـٰنِ",
     "translit": "ar-raḥmāni",
     "gloss": "the Most Gracious",
     "id": "rahman"
    },
    {
     "ar": "ٱلرَّحِيمِ",
     "translit": "ar-raḥīmi",
     "gloss": "the Most Merciful",
     "id": "rahim"
    }
   ],
   "translation": "The Entirely Merciful, the Especially Merciful,"
  },
  {
   "key": "1:4",
   "ayah": 4,
   "words": [
    {
     "ar": "مَـٰلِكِ",
     "translit": "māliki",
     "gloss": "Sovereign",
     "id": "malik"
    },
    {
     "ar": "يَوْمِ",
     "translit": "yawmi",
     "gloss": "of the Day",
     "id": "yawm"
    },
    {
     "ar": "ٱلدِّينِ",
     "translit": "ad-dīni",
     "gloss": "of Recompense",
     "id": "din"
    }
   ],
   "translation": "Sovereign of the Day of Recompense."
  },
  {
   "key": "1:5",
   "ayah": 5,
   "words": [
    {
     "ar": "إِيَّاكَ",
     "translit": "iyyāka",
     "gloss": "You alone",
     "id": "iyyaka"
    },
    {
     "ar": "نَعْبُدُ",
     "translit": "naʿbudu",
     "gloss": "we worship",
     "id": "nabud"
    },
    {
     "ar": "وَإِيَّاكَ نَسْتَعِينُ",
     "translit": "wa-iyyāka nastaʿīn",
     "gloss": "and You we ask for help",
     "id": "nastain"
    }
   ],
   "translation": "It is You we worship and You we ask for help."
  },
  {
   "key": "1:6",
   "ayah": 6,
   "words": [
    {
     "ar": "ٱهْدِنَا",
     "translit": "ihdinā",
     "gloss": "Guide us",
     "id": "ihdina"
    },
    {
     "ar": "ٱلصِّرَٰطَ",
     "translit": "aṣ-ṣirāṭa",
     "gloss": "to the path",
     "id": "sirat"
    },
    {
     "ar": "ٱلْمُسْتَقِيمَ",
     "translit": "al-mustaqīm",
     "gloss": "the straight",
     "id": "mustaqim"
    }
   ],
   "translation": "Guide us to the straight path —"
  },
  {
   "key": "1:7",
   "ayah": 7,
   "words": [
    {
     "ar": "صِرَٰطَ",
     "translit": "ṣirāṭa",
     "gloss": "to the path",
     "id": "sirat"
    },
    {
     "ar": "ٱلَّذِينَ أَنْعَمْتَ",
     "translit": "alladhīna anʿamta",
     "gloss": "of those You blessed",
     "id": "anamt"
    },
    {
     "ar": "عَلَيْهِمْ",
     "translit": "ʿalayhim",
     "gloss": "of those You blessed",
     "id": "anamt"
    },
    {
     "ar": "غَيْرِ ٱلْمَغْضُوبِ عَلَيْهِمْ",
     "translit": "ghayri l-maghḍūbi ʿalayhim",
     "gloss": "not of those who erred",
     "id": "ghayr"
    },
    {
     "ar": "وَلَا ٱلضَّآلِّينَ",
     "translit": "wa-lā ḍ-ḍāllīn",
     "gloss": "not of those who erred",
     "id": "ghayr"
    }
   ],
   "translation": "The path of those upon whom You have bestowed favor, not of those who have evoked [Your] anger or of those who are astray."
  }
 ],
 "2": [
  {
   "key": "2:1",
   "ayah": 1,
   "words": [
    {
     "ar": "الٓمٓ",
     "translit": "alif-lām-mīm",
     "gloss": "All praise",
     "id": "hamd"
    }
   ],
   "translation": "Alif, Lām, Mīm."
  },
  {
   "key": "2:2",
   "ayah": 2,
   "words": [
    {
     "ar": "ذَٰلِكَ",
     "translit": "dhālika",
     "gloss": "All praise",
     "id": "hamd"
    },
    {
     "ar": "ٱلْكِتَـٰبُ",
     "translit": "al-kitābu",
     "gloss": "of Recompense",
     "id": "din"
    },
    {
     "ar": "لَا رَيْبَ فِيهِ",
     "translit": "lā rayba fīh",
     "gloss": "Guide us",
     "id": "ihdina"
    },
    {
     "ar": "هُدًى لِّلْمُتَّقِينَ",
     "translit": "hudan lil-muttaqīn",
     "gloss": "Guide us",
     "id": "ihdina"
    }
   ],
   "translation": "This is the Book about which there is no doubt, a guidance for those conscious of Allah —"
  },
  {
   "key": "2:3",
   "ayah": 3,
   "words": [
    {
     "ar": "ٱلَّذِينَ يُؤْمِنُونَ",
     "translit": "alladhīna yuʾminūn",
     "gloss": "of those You blessed",
     "id": "anamt"
    },
    {
     "ar": "بِٱلْغَيْبِ",
     "translit": "bil-ghayb",
     "gloss": "of the worlds",
     "id": "alamin"
    },
    {
     "ar": "وَيُقِيمُونَ ٱلصَّلَوٰةَ",
     "translit": "wa-yuqīmūna ṣ-ṣalāh",
     "gloss": "the straight",
     "id": "mustaqim"
    }
   ],
   "translation": "Who believe in the unseen, establish prayer, and spend out of what We have provided for them,"
  },
  {
   "key": "2:4",
   "ayah": 4,
   "words": [
    {
     "ar": "وَٱلَّذِينَ يُؤْمِنُونَ",
     "translit": "wa-lladhīna yuʾminūn",
     "gloss": "of those You blessed",
     "id": "anamt"
    },
    {
     "ar": "بِمَآ أُنزِلَ إِلَيْكَ",
     "translit": "bimā unzila ilayka",
     "gloss": "Guide us",
     "id": "ihdina"
    },
    {
     "ar": "وَبِٱلْـَٔاخِرَةِ هُمْ يُوقِنُونَ",
     "translit": "wa-bil-ākhirati hum yūqinūn",
     "gloss": "of Recompense",
     "id": "din"
    }
   ],
   "translation": "And who believe in what has been revealed to you, and what was revealed before you, and of the Hereafter they are certain [in faith]."
  },
  {
   "key": "2:5",
   "ayah": 5,
   "words": [
    {
     "ar": "أُو۟لَـٰٓئِكَ",
     "translit": "ulāʾika",
     "gloss": "of those You blessed",
     "id": "anamt"
    },
    {
     "ar": "عَلَىٰ هُدًى",
     "translit": "ʿalā hudan",
     "gloss": "Guide us",
     "id": "ihdina"
    },
    {
     "ar": "مِّن رَّبِّهِمْ",
     "translit": "min rabbihim",
     "gloss": "Lord",
     "id": "rabb"
    },
    {
     "ar": "ٱلْمُفْلِحُونَ",
     "translit": "al-mufliḥūn",
     "gloss": "the straight",
     "id": "mustaqim"
    }
   ],
   "translation": "Those are upon [right] guidance from their Lord, and it is those who are the successful."
  }
 ],
 "112": [
  {
   "key": "112:1",
   "ayah": 1,
   "words": [
    {
     "ar": "قُلْ",
     "translit": "qul",
     "gloss": "Guide us",
     "id": "ihdina"
    },
    {
     "ar": "هُوَ",
     "translit": "huwa",
     "gloss": "You alone",
     "id": "iyyaka"
    },
    {
     "ar": "ٱللَّهُ",
     "translit": "allāhu",
     "gloss": "of Allah",
     "id": "allah"
    },
    {
     "ar": "أَحَدٌ",
     "translit": "aḥad",
     "gloss": "of Allah",
     "id": "allah"
    }
   ],
   "translation": "Say, \"He is Allah, [who is] One,"
  },
  {
   "key": "112:2",
   "ayah": 2,
   "words": [
    {
     "ar": "ٱللَّهُ",
     "translit": "allāhu",
     "gloss": "of Allah",
     "id": "allah"
    },
    {
     "ar": "ٱلصَّمَدُ",
     "translit": "aṣ-ṣamad",
     "gloss": "Lord",
     "id": "rabb"
    }
   ],
   "translation": "Allah, the Eternal Refuge."
  },
  {
   "key": "112:3",
   "ayah": 3,
   "words": [
    {
     "ar": "لَمْ يَلِدْ",
     "translit": "lam yalid",
     "gloss": "Lord",
     "id": "rabb"
    },
    {
     "ar": "وَلَمْ يُولَدْ",
     "translit": "wa-lam yūlad",
     "gloss": "Lord",
     "id": "rabb"
    }
   ],
   "translation": "He neither begets nor is born,"
  },
  {
   "key": "112:4",
   "ayah": 4,
   "words": [
    {
     "ar": "وَلَمْ يَكُن لَّهُۥ",
     "translit": "wa-lam yakun lahū",
     "gloss": "is for Allah",
     "id": "lillah"
    },
    {
     "ar": "كُفُوًا أَحَدٌۢ",
     "translit": "kufuwan aḥad",
     "gloss": "of Allah",
     "id": "allah"
    }
   ],
   "translation": "Nor is there to Him any equivalent.\""
  }
 ]
};
