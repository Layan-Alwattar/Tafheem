export interface Word { ar: string; root: string; tr: string; gloss: string; desc: string; occurrences: string; lexicon: string; grammar: string; chips?: string[] }
export interface RichWord {
  rootTr: string; occBadge: string; occText: string; lexBadge: string;
  derived: { arabic: string; meaning: string; count: string }[];
  occList: { ref: string; word: string }[];
  arLex: Record<DictKey, string>;
  grammar: { pos: string; lemma: string; tiles: { label: string; value: string }[] };
}
export type DictKey = "lisan" | "maqayis" | "raghib";
export interface LaneEntry { meta: string; entries?: { title: string; content: string[] }[] }
export interface Verse { ref: string; end: string; translation: string; tokens: { key: string; ar: string; highlight?: boolean }[] }

export const words: Record<string, Word> = {
  "watlu": {
    "ar": "وَاتْلُ",
    "root": "ت - ل - و",
    "tr": "wa-tlu",
    "gloss": "And recite / convey sequentially",
    "desc": "Signifies reciting consecutively where one word follows another in careful contemplation.",
    "occurrences": "Occurs 63 times across the Qur’an in various forms of recitation and following.",
    "lexicon": "Tala ash-shay’a: to follow behind it; tilawah implies recitation that results in active adherence and following.",
    "grammar": "Imperative verb (Form I), addressed to the Prophet, with prefix wa-."
  },
  "alayhim": {
    "ar": "عَلَيْهِمْ",
    "root": "ع - ل - ي",
    "tr": "‘alayhim",
    "gloss": "unto them / upon them",
    "desc": "Preposition indicating direct delivery to the listening community.",
    "occurrences": "High frequency Quranic prepositional pronoun.",
    "lexicon": "Preposition ‘alā with 3rd person plural masculine pronoun hum.",
    "grammar": "Prepositional phrase (harf jarr + damīr)."
  },
  "nabaa": {
    "ar": "نَبَأَ",
    "root": "ن - ب - أ",
    "tr": "naba’a",
    "gloss": "the momentous report / news",
    "desc": "Unlike ordinary khabar (casual talk), naba’ refers to news of immense consequence carrying profound instruction.",
    "occurrences": "Occurs 160 times in the Qur’an, always denoting grave, truthful announcements.",
    "lexicon": "An-Naba’: A statement that bears high gravity and unquestioned truth, demanding thoughtful attention.",
    "grammar": "Accusative noun, direct object (maf‘ūl bih)."
  },
  "alladhi": {
    "ar": "الَّذِي",
    "root": "ا - ل - ذ",
    "tr": "alladhī",
    "gloss": "the one who",
    "desc": "Relative pronoun introducing the cautionary individual.",
    "occurrences": "Common relative pronoun in Quranic syntax.",
    "lexicon": "Singular masculine relative pronoun.",
    "grammar": "Ism mawsūl in genitive construct."
  },
  "ataynahu": {
    "ar": "آتَيْنَاهُ",
    "root": "أ - ت - ي",
    "tr": "ātaynāhu",
    "gloss": "We bestowed upon him",
    "desc": "Bestowal from divine grace, giving him deep familiarity and knowledge of revelation.",
    "occurrences": "Occurs 549 times across the Qur’an.",
    "lexicon": "’Ātā: Form IV verb meaning to grant or impart with care.",
    "grammar": "Past tense verb (Form IV) with 1st person plural subject \"We\" and 3rd person singular object."
  },
  "ayatina": {
    "ar": "آيَاتِنَا",
    "root": "أ - ي - ي",
    "tr": "āyātinā",
    "gloss": "Our signs / verses",
    "desc": "Proofs, divine indicators, and guidance that orient human understanding toward truth.",
    "occurrences": "Occurs 382 times in the Qur’an.",
    "lexicon": "Āyah: A clear sign, miracle, or verse that directly testifies to the Creator.",
    "grammar": "Plural noun in construct with 1st person plural possessive pronoun."
  },
  "fansalakha": {
    "ar": "فَانْسَلَخَ",
    "root": "س - ل - خ",
    "tr": "fa-insalakha",
    "gloss": "so he peeled away / stripped himself bare",
    "desc": "The primary physical meaning is stripping the skin off an animal or a snake shedding its slough. Metaphorically, he stripped away all spiritual protection after having been clothed in divine signs.",
    "occurrences": "Appears 3 times in the Qur’an: 9:5 for ending sacred months, 36:37 for peeling daytime from night, and here (7:175).",
    "lexicon": "Salakha ash-shay’a: He stripped off the skin. Said of a snake: insalakha min jildihi (it slipped out of its old skin). Metaphorically: to shed values willfully.",
    "grammar": "Verb Form VII (Infa‘ala: مطاوعة) indicating internal surrender and willful shedding of guidance.",
    "chips": [
      "sheds skin",
      "slips away",
      "detaches willfully",
      "strips bare"
    ]
  },
  "minha": {
    "ar": "مِنْهَا",
    "root": "م - ن",
    "tr": "minhā",
    "gloss": "from them",
    "desc": "Separation from the signs and moral guidance.",
    "occurrences": "High frequency preposition.",
    "lexicon": "Preposition of separation and departure.",
    "grammar": "Preposition + feminine pronoun referring back to āyāt."
  },
  "faatbaahu": {
    "ar": "فَأَتْبَعَهُ",
    "root": "ت - ب - ع",
    "tr": "fa-atba‘ahu",
    "gloss": "so Satan overtook and pursued him",
    "desc": "Satan tracked him down relentlessly once he lost his armor of divine consciousness.",
    "occurrences": "Occurs 172 times across various verb patterns.",
    "lexicon": "Atba‘ahu: He reached him, overtook him, and stayed attached to his footsteps.",
    "grammar": "Form IV verb with conjunction fa- indicating direct result."
  },
  "shaytan": {
    "ar": "الشَّيْطَانُ",
    "root": "ش - ط - ن",
    "tr": "ash-shayṭānu",
    "gloss": "Satan / the whisperer",
    "desc": "Derived from shatan (to be distant from goodness and truth).",
    "occurrences": "Occurs 88 times in the Qur’an.",
    "lexicon": "Shatana: He was or became distant or remote from righteousness.",
    "grammar": "Definite nominative singular noun (fā‘il)."
  },
  "fakana": {
    "ar": "فَكَانَ",
    "root": "ك - و - ن",
    "tr": "fa-kāna",
    "gloss": "and he became",
    "desc": "State transition after succumbing to misguidance.",
    "occurrences": "High frequency incomplete verb.",
    "lexicon": "Incomplete verb of state (kāna wa akhawatuhā).",
    "grammar": "Past tense verb of state with implicit pronoun."
  },
  "mina": {
    "ar": "مِنَ",
    "root": "م - ن",
    "tr": "mina",
    "gloss": "among / of",
    "desc": "Preposition of categorization.",
    "occurrences": "Common preposition.",
    "lexicon": "Min al-tab‘īdiyyah (indicating part of a whole).",
    "grammar": "Preposition governing the following noun."
  },
  "ghawin": {
    "ar": "الْغَاوِينَ",
    "root": "غ - و - ي",
    "tr": "al-ghāwīna",
    "gloss": "those who went astray",
    "desc": "Ghayy is straying that occurs while possessing knowledge, unlike ordinary dhalal (ignorant error).",
    "occurrences": "Occurs 22 times in the Qur’an.",
    "lexicon": "Al-Ghayy: Corruption of belief and practice despite having seen the guidance.",
    "grammar": "Plural masculine participle in the genitive case."
  },
  "walaw": {
    "ar": "وَلَوْ",
    "root": "ل - و",
    "tr": "wa-law",
    "gloss": "And if",
    "desc": "Hypothetical particle of conditional possibility.",
    "occurrences": "Common conditional particle.",
    "lexicon": "Law: conditional of what did not occur.",
    "grammar": "Conditional particle."
  },
  "shina": {
    "ar": "شِئْنَا",
    "root": "ش - ي - أ",
    "tr": "shi’nā",
    "gloss": "We had willed",
    "desc": "Signifies divine sovereignty and choice.",
    "occurrences": "Occurs 519 times.",
    "lexicon": "Sha’a: to will, desire, or determine.",
    "grammar": "Past tense verb, 1st person plural."
  },
  "larafanahu": {
    "ar": "لَرَفَعْنَاهُ",
    "root": "ر - ف - ع",
    "rootDesc": "Raising in honor, dignity, and spiritual elevation.",
    "tr": "la-rafa‘nāhu",
    "gloss": "We would have elevated him",
    "occurrences": "Occurs 29 times.",
    "lexicon": "Rafa‘a: to raise high physically or honorifically.",
    "grammar": "Past verb with emphatic lām and object pronoun."
  },
  "biha": {
    "ar": "بِهَا",
    "root": "ب - ه",
    "tr": "bihā",
    "gloss": "thereby / through them",
    "desc": "Through steadfast practice of the signs.",
    "occurrences": "Common prepositional construct.",
    "lexicon": "Preposition of instrumentality.",
    "grammar": "Harf jarr + damīr."
  },
  "walakinnahu": {
    "ar": "وَلَٰكِنَّهُ",
    "root": "ل - ك - ن",
    "tr": "wa-lākinnahu",
    "gloss": "but he instead",
    "desc": "Contrastive particle highlighting personal willful failure.",
    "occurrences": "Common contrastive particle.",
    "lexicon": "Lākinna: particle of rectification (istidrāk).",
    "grammar": "Harf mushabbah bi-l-fi‘l."
  },
  "akhlada": {
    "ar": "أَخْلَدَ",
    "root": "خ - ل - د",
    "tr": "akhlada",
    "gloss": "clung heavily to the earth / sank downward",
    "desc": "Derived from khuld (perpetuity). He cleaved heavily to mortal terrestrial comfort as if he would live forever on earth, turning down divine ascension.",
    "occurrences": "Occurs 87 times throughout the Qur’an, notably here and Surah 104:3.",
    "lexicon": "Akhlada ila al-ard: He inclined heavily toward the terrestrial ground, cleaved to it, and made himself base.",
    "grammar": "Verb Form IV (Af‘ala) with directional preposition \"ila al-ard\".",
    "chips": [
      "clung heavily",
      "gravitated downward",
      "cleaved to earth",
      "sought permanence"
    ]
  },
  "ila": {
    "ar": "إِلَى",
    "root": "إ - ل - ي",
    "tr": "‘ilā",
    "gloss": "unto / towards",
    "desc": "Directional preposition.",
    "occurrences": "Preposition of limit and direction.",
    "lexicon": "Harf ghāyah.",
    "grammar": "Preposition."
  },
  "ard": {
    "ar": "الْأَرْضِ",
    "root": "أ - ر - ض",
    "tr": "al-’arḍ",
    "gloss": "the earth / base worldly plane",
    "desc": "The physical, terrestrial world and its immediate distractions.",
    "occurrences": "Occurs 461 times.",
    "lexicon": "Al-Ard: the terrestrial sphere below heaven.",
    "grammar": "Genitive singular noun."
  },
  "wattabaa": {
    "ar": "وَاتَّبَعَ",
    "root": "ت - ب - ع",
    "tr": "wa-ttaba‘a",
    "gloss": "and pursued",
    "desc": "Following base whims as a guiding compass.",
    "occurrences": "Common Form VIII verb.",
    "lexicon": "Ittaba‘a: to follow deliberately step by step.",
    "grammar": "Past tense verb (Form VIII)."
  },
  "hawahu": {
    "ar": "هَوَاهُ",
    "root": "ه - و - ي",
    "tr": "hawāhu",
    "gloss": "his vain desires / downward fall",
    "desc": "Hawa carries both the meaning of fleeting base impulse and the physical action of plummeting down a chasm.",
    "occurrences": "Occurs 38 times in the Qur’an.",
    "lexicon": "Hawa: A fall from on high to low; hence passion or vain caprice because it casts down its possessor into ruin.",
    "grammar": "Accusative noun with possessive pronoun hu.",
    "chips": [
      "downward pull",
      "fleeting desire",
      "plummeting whim",
      "unanchored impulse"
    ]
  },
  "famathaluhu": {
    "ar": "فَمَثَلُهُ",
    "root": "م - ث - ل",
    "tr": "fa-mathaluhu",
    "gloss": "so his likeness is",
    "desc": "Introducing the striking parabolic example.",
    "occurrences": "Occurs 168 times.",
    "lexicon": "Mathal: parable, likeness, example.",
    "grammar": "Nominative noun with possessive pronoun."
  },
  "kamathali": {
    "ar": "كَمَثَلِ",
    "root": "م - ث - ل",
    "tr": "ka-mathali",
    "gloss": "as the likeness of",
    "desc": "Comparative prepositional phrase.",
    "occurrences": "Comparative construct.",
    "lexicon": "Kāf of comparison + mathal.",
    "grammar": "Preposition + noun."
  },
  "kalb": {
    "ar": "الْكَلْبِ",
    "root": "ك - ل - ب",
    "tr": "al-kalb",
    "gloss": "the dog",
    "desc": "The creature chosen to illustrate chronic, restless thirst.",
    "occurrences": "Occurs 5 times in the Qur’an.",
    "lexicon": "Al-Kalb: canine creature.",
    "grammar": "Genitive singular noun (mudāf ilayh)."
  },
  "in": {
    "ar": "إِن",
    "root": "إ - ن",
    "tr": "’in",
    "gloss": "if",
    "desc": "Conditional particle.",
    "occurrences": "Conditional particle.",
    "lexicon": "Harf shart.",
    "grammar": "Conditional particle."
  },
  "tahmil": {
    "ar": "تَحْمِلْ",
    "root": "ح - م - ل",
    "tr": "taḥmil",
    "gloss": "you drive him away",
    "desc": "Pressuring or urging the animal.",
    "occurrences": "Occurs 64 times in various meanings.",
    "lexicon": "Hamala ‘alayhi: to charge or drive away.",
    "grammar": "Jussive imperfect verb (Form I)."
  },
  "alayhi": {
    "ar": "عَلَيْهِ",
    "root": "ع - ل - ي",
    "tr": "‘alayhi",
    "gloss": "upon him",
    "desc": "Preposition + pronoun.",
    "occurrences": "Common construct.",
    "lexicon": "Harf jarr + damīr.",
    "grammar": "Prepositional phrase."
  },
  "yalhath": {
    "ar": "يَلْهَثْ",
    "root": "ل - ه - ث",
    "tr": "yalhath",
    "gloss": "it pants relentlessly",
    "desc": "Panting continuously with tongue hanging out, never calmed by resting or exertion.",
    "occurrences": "Appears twice in this exact verse.",
    "lexicon": "Lahatha al-kalb: he protruded his tongue from extreme thirst, heat, or chronic habit.",
    "grammar": "Jussive imperfect verb (jawab shart)."
  },
  "aw": {
    "ar": "أَوْ",
    "root": "أ - و",
    "tr": "’aw",
    "gloss": "or if",
    "desc": "Conjunctive alternative particle.",
    "occurrences": "Common coordinating conjunction.",
    "lexicon": "Harf ‘atf.",
    "grammar": "Conjunction."
  },
  "tatrukhu": {
    "ar": "تَتْرُكْهُ",
    "root": "ت - ر - ك",
    "tr": "tatrukhu",
    "gloss": "you leave it alone",
    "desc": "Leaving it unbothered in repose.",
    "occurrences": "Occurs 43 times.",
    "lexicon": "Taraka: to leave, abandon, or forgo.",
    "grammar": "Jussive conditional verb."
  },
  "yalhath2": {
    "ar": "يَلْهَثْ",
    "root": "ل - ه - ث",
    "tr": "yalhath",
    "gloss": "it still pants",
    "desc": "Emphasizing the ceaseless inner agitation that material desires produce.",
    "occurrences": "Second occurrence in 7:176.",
    "lexicon": "Laha-tha: chronic panting and agitation.",
    "grammar": "Jussive imperfect verb."
  },
  "saa": {
    "ar": "سَاءَ",
    "root": "س - و - أ",
    "tr": "sā’a",
    "gloss": "Evil and wretched is",
    "desc": "Verb of dispraise highlighting grave tragedy.",
    "occurrences": "Occurs 167 times.",
    "lexicon": "Sā’a: verb of dispraise (fi‘l dhamm).",
    "grammar": "Verb of dispraise."
  },
  "mathalan": {
    "ar": "مَثَلًا",
    "root": "م - ث - ل",
    "tr": "mathalan",
    "gloss": "as an example",
    "desc": "Specification of the bad state.",
    "occurrences": "Common accusative noun.",
    "lexicon": "Tamyīz specification.",
    "grammar": "Accusative noun (tamyīz)."
  },
  "alqawmu": {
    "ar": "الْقَوْمُ",
    "root": "ق - و - م",
    "tr": "al-qawmu",
    "gloss": "the people / collective folk",
    "desc": "Derived from Qiyām (to stand, maintain, take responsibility). When people reinforce each other in error, wrongdoing becomes collective.",
    "occurrences": "Occurs 660 times across the Qur’an.",
    "lexicon": "Al-Qawm: A body of persons standing collectively together for mutual preservation.",
    "grammar": "Nominative definite noun (makhsūs bi-dh-dhamm).",
    "chips": [
      "collective people",
      "standing folk",
      "society",
      "shared culture"
    ]
  },
  "alladhina": {
    "ar": "الَّذِينَ",
    "root": "ا - ل - ذ",
    "tr": "alladhīna",
    "gloss": "who",
    "desc": "Plural masculine relative pronoun.",
    "occurrences": "Common relative pronoun.",
    "lexicon": "Ism mawsūl.",
    "grammar": "Relative pronoun."
  },
  "kadhdhabu": {
    "ar": "كَذَّبُوا",
    "root": "ك - ذ - ب",
    "tr": "kadhabū",
    "gloss": "denied / gave the lie to",
    "desc": "Willful rejection of proven truth.",
    "occurrences": "Occurs 282 times in Form II.",
    "lexicon": "Kadhdhaba: to reject as false deliberately.",
    "grammar": "Past tense verb (Form II), plural."
  },
  "biayatina": {
    "ar": "بِآيَاتِنَا",
    "root": "أ - ي - ي",
    "tr": "bi-āyātinā",
    "gloss": "Our signs",
    "desc": "Preposition with divine indicators.",
    "occurrences": "Prepositional phrase.",
    "lexicon": "Bā of relation + āyāt + nā.",
    "grammar": "Prepositional phrase."
  },
  "waanfusahum": {
    "ar": "وَأَنْفُسَهُمْ",
    "root": "ن - ف - س",
    "tr": "wa-’anfusahum",
    "gloss": "and upon their own souls",
    "desc": "Preposed object indicating that their denial harmed nobody but themselves.",
    "occurrences": "Occurs 298 times.",
    "lexicon": "Nafs: the soul, self, consciousness.",
    "grammar": "Accusative direct object, preposed for emphasis."
  },
  "kanu": {
    "ar": "كَانُوا",
    "root": "ك - و - ن",
    "tr": "kānū",
    "gloss": "they were habitually",
    "desc": "Signifies an ongoing, entrenched pattern of behavior.",
    "occurrences": "Plural verb of state.",
    "lexicon": "Kāna plural.",
    "grammar": "Past verb of state, 3rd person plural."
  },
  "yazlimun": {
    "ar": "يَظْلِمُونَ",
    "root": "ظ - ل - م",
    "tr": "yaẓlimūna",
    "gloss": "wronging themselves / committing injustice",
    "desc": "Zulm in classical Arabic is placing something where it does not belong. Subjugating a divine intellect to animalistic whims is the ultimate displacement and injustice to one’s own soul.",
    "occurrences": "Occurs 315 times in the Qur’an.",
    "lexicon": "Wada‘a ash-shay’a fi ghayri mawdi‘ihi: Putting a thing in a place not its own; darkness of conscience.",
    "grammar": "Imperfect continuous verb (3rd person plural masculine).",
    "chips": [
      "misplacement",
      "self-wronging",
      "injustice",
      "spiritual darkness"
    ]
  },
  "man": {
    "ar": "مَنْ",
    "root": "م - ن",
    "tr": "man",
    "gloss": "Whomever",
    "desc": "Conditional relative pronoun.",
    "occurrences": "Conditional noun.",
    "lexicon": "Ism shart.",
    "grammar": "Conditional pronoun."
  },
  "yahdi": {
    "ar": "يَهْدِ",
    "root": "ه - د - ي",
    "tr": "yahdi",
    "gloss": "guides / directs with gentle care",
    "desc": "Huda is gentle, loving guidance that leads straight to safety, etymologically linked with hadiyyah (a cherished gift).",
    "occurrences": "Occurs 316 times across the Qur’an.",
    "lexicon": "Hada-hu: He showed him the course, guided him with gentle affection.",
    "grammar": "Jussive imperfect verb after conditional man (fi‘l shart).",
    "chips": [
      "guides gently",
      "loving gift",
      "safe path",
      "illumination"
    ]
  },
  "allahu": {
    "ar": "اللَّهُ",
    "root": "أ - ل - ه",
    "tr": "Allāhu",
    "gloss": "Allah",
    "desc": "The Supreme Proper Name of God.",
    "occurrences": "Occurs 2,699 times.",
    "lexicon": "Al-Ilāh: The Sole Deity adored in love and majesty.",
    "grammar": "Nominative proper noun (fā‘il)."
  },
  "fahuwa": {
    "ar": "فَهُوَ",
    "root": "ه - و",
    "tr": "fa-huwa",
    "gloss": "then he is",
    "desc": "Consequence particle + pronoun.",
    "occurrences": "Conjunctive pronoun.",
    "lexicon": "Fā al-jazā’ + huwa.",
    "grammar": "Independent pronoun in apodosis."
  },
  "almuhtadi": {
    "ar": "الْمُهْتَدِي",
    "root": "ه - د - ي",
    "tr": "al-muhtadī",
    "gloss": "the truly guided one",
    "desc": "Form VIII participle expressing deep, internal acceptance and assimilation of guidance.",
    "occurrences": "Participle of Form VIII.",
    "lexicon": "Ihtada: He received guidance and walked firmly upon it.",
    "grammar": "Definite active participle (Form VIII)."
  },
  "waman": {
    "ar": "وَمَنْ",
    "root": "م - ن",
    "tr": "wa-man",
    "gloss": "and whomever",
    "desc": "Parallel condition.",
    "occurrences": "Conditional pronoun.",
    "lexicon": "Harf ‘atf + ism shart.",
    "grammar": "Conditional pronoun."
  },
  "yudlil": {
    "ar": "يُضْلِلْ",
    "root": "ض - ل - ل",
    "tr": "yuḍlil",
    "gloss": "He allows to stray",
    "desc": "Leaving one to the consequences of their deliberate downward attachment.",
    "occurrences": "Occurs 191 times.",
    "lexicon": "Adalla: He let him stray after he willfully detached.",
    "grammar": "Jussive conditional verb (Form IV)."
  },
  "faulaika": {
    "ar": "فَأُولَٰئِكَ",
    "root": "أ - و - ل",
    "tr": "fa-’ulā’ika",
    "gloss": "then those",
    "desc": "Demonstrative pronoun for distant consequence.",
    "occurrences": "Plural demonstrative.",
    "lexicon": "Ism ishārah.",
    "grammar": "Demonstrative pronoun subject."
  },
  "humu": {
    "ar": "هُمُ",
    "root": "ه - م",
    "tr": "humu",
    "gloss": "they exclusively are",
    "desc": "Pronoun of separation (damīr al-fasl) conferring exclusivity.",
    "occurrences": "Damīr fasl.",
    "lexicon": "Damīr al-fasl for emphasis and exclusivity.",
    "grammar": "Pronoun of separation."
  },
  "alkhasirun": {
    "ar": "الْخَاسِرُونَ",
    "root": "خ - س - ر",
    "tr": "al-khāsirūna",
    "gloss": "the true losers",
    "desc": "Loss of ultimate purpose, intellect, and spiritual eternal return.",
    "occurrences": "Occurs 65 times.",
    "lexicon": "Khasira: to suffer irreversible bankruptcy and loss.",
    "grammar": "Definite plural masculine active participle (khabar)."
  }
};

export const richWords: Partial<Record<string, RichWord>> = {
  "fansalakha": {
    "rootTr": "s - l - kh",
    "occBadge": "3 Total",
    "occText": "Appears 3 times in the Qur'an",
    "derived": [
      {
        "arabic": "فَانْسَلَخَ",
        "meaning": "So he detached himself",
        "count": "1×"
      },
      {
        "arabic": "انْسَلَخَ",
        "meaning": "Passed away (sacred months)",
        "count": "1×"
      },
      {
        "arabic": "نَسْلَخُ",
        "meaning": "We peel away (day from night)",
        "count": "1×"
      }
    ],
    "occList": [
      {
        "ref": "Al-A‘rāf 7:175",
        "word": "فَانْسَلَخَ"
      },
      {
        "ref": "At-Tawbah 9:5",
        "word": "انْسَلَخَ"
      },
      {
        "ref": "Yā-Sīn 36:37",
        "word": "نَسْلَخُ"
      }
    ],
    "lexBadge": "Verb Form VII",
    "arLex": {
      "lisan": "<p class=\"font-bold text-primary text-base\">السَّلْخُ: كَشْطُ الجِلْدِ عَنِ الشَّاةِ وَنَحْوِهَا.</p><p>وَقَوْلُهُ تَعَالَى: ﴿فَانْسَلَخَ مِنْهَا﴾ أَيْ تَجَرَّدَ مِنْ آيَاتِ اللَّهِ وَخَرَجَ عَنْهَا كَمَا تَنْسَلِخُ الحَيَّةُ مِنْ قِشْرِهَا.</p>",
      "maqayis": "<p class=\"font-bold text-primary text-base\">السين واللام والخاء: أَصْلٌ وَاحِدٌ يَدُلُّ عَلَى كَشْطِ الشَّيْءِ عَنِ الشَّيْءِ.</p><p>تَقُولُ: سَلَخْتُ الإِهَابَ، وَانْسَلَخَ النَّهَارُ مِنَ اللَّيْلِ، وَانْسَلَخَ الرَّجُلُ مِنْ دِينِهِ إِذَا خَرَجَ مِنْهُ بِالكُلِّيَّةِ.</p>",
      "raghib": "<p class=\"font-bold text-primary text-base\">السَّلْخُ: نَزْعُ الجِلْدِ عَمَّا عَلَيْهِ.</p><p>وَاسْتُعِيرَ لِلْخُرُوجِ عَنِ الشَّيْءِ خُرُوجًا تَامًّا؛ وَقَوْلُهُ ﴿فَانْسَلَخَ مِنْهَا﴾ تَصْوِيرٌ لِمُفَارَقَتِهِ لِلْآيَاتِ بَعْدَ مُلَابَسَتِهَا.</p>"
    },
    "grammar": {
      "pos": "Verb (Form VII)",
      "lemma": "انْسَلَخَ",
      "tiles": [
        {
          "label": "Tense",
          "value": "Past (Perfect)"
        },
        {
          "label": "Form",
          "value": "Form VII (Infa‘ala)"
        },
        {
          "label": "Voice",
          "value": "Active"
        },
        {
          "label": "Person / Number",
          "value": "3rd Masc. Singular"
        }
      ]
    }
  },
  "akhlada": {
    "rootTr": "kh - l - d",
    "occBadge": "87 Total",
    "occText": "Appears 87 times in the Qur'an",
    "derived": [
      {
        "arabic": "أَخْلَدَ",
        "meaning": "Clung heavily to earth",
        "count": "1×"
      },
      {
        "arabic": "خَالِدُونَ",
        "meaning": "Abiding eternally",
        "count": "43×"
      },
      {
        "arabic": "الْخُلْدُ",
        "meaning": "Eternity / permanence",
        "count": "6×"
      }
    ],
    "occList": [
      {
        "ref": "Al-A‘rāf 7:176",
        "word": "أَخْلَدَ"
      },
      {
        "ref": "Al-Humazah 104:3",
        "word": "أَخْلَدَهُ"
      },
      {
        "ref": "Al-Baqarah 2:25",
        "word": "خَالِدُونَ"
      }
    ],
    "lexBadge": "Verb Form IV",
    "arLex": {
      "lisan": "<p class=\"font-bold text-primary text-base\">أَخْلَدَ إِلَى الأَرْضِ: رَكَنَ إِلَيْهَا وَأَقَامَ بِهَا.</p><p>وَالخُلْدُ: دَوَامُ البَقَاءِ؛ وَمَعْنَى ﴿أَخْلَدَ إِلَى الأَرْضِ﴾ أَيْ مَالَ إِلَى الدُّنْيَا وَسَكَنَ إِلَيْهَا كَأَنَّهُ مُخَلَّدٌ فِيهَا.</p>",
      "maqayis": "<p class=\"font-bold text-primary text-base\">الخاء واللام والدال: أَصْلٌ يَدُلُّ عَلَى الثَّبَاتِ وَالمُلَازَمَةِ.</p><p>فَأَخْلَدَ إِلَى الشَّيْءِ إِذَا لَزِمَهُ وَاطْمَأَنَّ إِلَيْهِ وَلَمْ يَرْتَفِعْ عَنْهُ.</p>",
      "raghib": "<p class=\"font-bold text-primary text-base\">الإِخْلَادُ: اللُّزُومُ عَلَى جِهَةِ الرُّكُونِ.</p><p>وَقَوْلُهُ ﴿أَخْلَدَ إِلَى الأَرْضِ﴾ تَعْبِيرٌ عَنْ هُبُوطِ الهِمَّةِ إِلَى المَحْسُوسَاتِ الدُّنْيَوِيَّةِ.</p>"
    },
    "grammar": {
      "pos": "Verb (Form IV)",
      "lemma": "أَخْلَدَ",
      "tiles": [
        {
          "label": "Tense",
          "value": "Past (Perfect)"
        },
        {
          "label": "Form",
          "value": "Form IV (Af‘ala)"
        },
        {
          "label": "Voice",
          "value": "Active"
        },
        {
          "label": "Person / Number",
          "value": "3rd Masc. Singular"
        }
      ]
    }
  },
  "hawahu": {
    "rootTr": "h - w - y",
    "occBadge": "38 Total",
    "occText": "Appears 38 times in the Qur'an",
    "derived": [
      {
        "arabic": "هَوَاهُ",
        "meaning": "His vain desire",
        "count": "5×"
      },
      {
        "arabic": "الْهَوَى",
        "meaning": "Caprice / passion",
        "count": "11×"
      },
      {
        "arabic": "هَوَى",
        "meaning": "Plummeted / fell",
        "count": "3×"
      }
    ],
    "occList": [
      {
        "ref": "Al-A‘rāf 7:176",
        "word": "هَوَاهُ"
      },
      {
        "ref": "Al-Furqān 25:43",
        "word": "هَوَاهُ"
      },
      {
        "ref": "An-Najm 53:1",
        "word": "هَوَى"
      }
    ],
    "lexBadge": "Noun",
    "arLex": {
      "lisan": "<p class=\"font-bold text-primary text-base\">الهَوَى: مَيْلُ النَّفْسِ إِلَى الشَّيْءِ، وَأَصْلُهُ مِنَ الهُوِيِّ أَيِ السُّقُوطِ.</p><p>سُمِّيَ هَوًى لِأَنَّهُ يَهْوِي بِصَاحِبِهِ فِي الدُّنْيَا وَالآخِرَةِ.</p>",
      "maqayis": "<p class=\"font-bold text-primary text-base\">الهاء والواو والياء: يَدُلُّ عَلَى خُلُوٍّ وَسُقُوطٍ.</p><p>وَهَوَتِ النَّفْسُ إِلَى الشَّيْءِ تَهْوِي إِذَا أَحَبَّتْهُ وَانْجَذَبَتْ إِلَيْهِ دُونَ بَصِيرَةٍ.</p>",
      "raghib": "<p class=\"font-bold text-primary text-base\">الهَوَى: مَيْلُ النَّفْسِ إِلَى الشَّهْوَةِ مِنْ غَيْرِ دَاعِي العَقْلِ.</p><p>وَلِذَا ذُمَّ اتِّبَاعُهُ فِي القُرْآنِ لِأَنَّهُ يُعْمِي عَنِ الحَقِّ.</p>"
    },
    "grammar": {
      "pos": "Noun",
      "lemma": "هَوًى",
      "tiles": [
        {
          "label": "Definiteness",
          "value": "Definite (Construct)"
        },
        {
          "label": "Case",
          "value": "Accusative"
        },
        {
          "label": "Gender",
          "value": "Masculine"
        },
        {
          "label": "Number",
          "value": "Singular"
        }
      ]
    }
  },
  "yazlimun": {
    "rootTr": "ẓ - l - m",
    "occBadge": "315 Total",
    "occText": "Appears 315 times in the Qur'an",
    "derived": [
      {
        "arabic": "يَظْلِمُونَ",
        "meaning": "They wrong themselves",
        "count": "21×"
      },
      {
        "arabic": "ظُلْم",
        "meaning": "Injustice / darkness",
        "count": "20×"
      },
      {
        "arabic": "ظَالِمُونَ",
        "meaning": "Wrongdoers",
        "count": "39×"
      }
    ],
    "occList": [
      {
        "ref": "Al-A‘rāf 7:177",
        "word": "يَظْلِمُونَ"
      },
      {
        "ref": "Al-Baqarah 2:57",
        "word": "يَظْلِمُونَ"
      },
      {
        "ref": "Āl ‘Imrān 3:117",
        "word": "يَظْلِمُونَ"
      }
    ],
    "lexBadge": "Verb Form I",
    "arLex": {
      "lisan": "<p class=\"font-bold text-primary text-base\">الظُّلْمُ: وَضْعُ الشَّيْءِ فِي غَيْرِ مَوْضِعِهِ.</p><p>وَظَلَمَ نَفْسَهُ إِذَا أَوْرَدَهَا مَوَارِدَ الهَلَكَةِ بِإِعْرَاضِهِ عَنِ الحَقِّ.</p>",
      "maqayis": "<p class=\"font-bold text-primary text-base\">الظاء واللام والميم: أَصْلَانِ: خِلَافُ الضِّيَاءِ، وَالمَيْلُ عَنِ القَصْدِ.</p><p>فَالظُّلْمُ عَدُولٌ عَنِ الصَّوَابِ يُورِثُ ظُلْمَةً فِي القَلْبِ.</p>",
      "raghib": "<p class=\"font-bold text-primary text-base\">الظُّلْمُ ثَلَاثَةٌ: ظُلْمٌ بَيْنَ الإِنْسَانِ وَاللَّهِ، وَبَيْنَهُ وَبَيْنَ النَّاسِ، وَبَيْنَهُ وَبَيْنَ نَفْسِهِ.</p><p>وَكُلُّهَا فِي الحَقِيقَةِ ظُلْمٌ لِلنَّفْسِ لِأَنَّ عَاقِبَتَهُ تَعُودُ عَلَيْهَا.</p>"
    },
    "grammar": {
      "pos": "Verb (Form I)",
      "lemma": "ظَلَمَ",
      "tiles": [
        {
          "label": "Tense",
          "value": "Imperfect"
        },
        {
          "label": "Mood",
          "value": "Indicative"
        },
        {
          "label": "Voice",
          "value": "Active"
        },
        {
          "label": "Person / Number",
          "value": "3rd Masc. Plural"
        }
      ]
    }
  },
  "yahdi": {
    "rootTr": "h - d - y",
    "occBadge": "316 Total",
    "occText": "Appears 316 times in the Qur'an",
    "derived": [
      {
        "arabic": "يَهْدِ",
        "meaning": "He guides",
        "count": "14×"
      },
      {
        "arabic": "الْهُدَى",
        "meaning": "The guidance",
        "count": "85×"
      },
      {
        "arabic": "الْمُهْتَدِي",
        "meaning": "The rightly guided",
        "count": "2×"
      }
    ],
    "occList": [
      {
        "ref": "Al-A‘rāf 7:178",
        "word": "يَهْدِ"
      },
      {
        "ref": "Al-Kahf 18:17",
        "word": "يَهْدِ"
      },
      {
        "ref": "Al-Isrā’ 17:97",
        "word": "يَهْدِ"
      }
    ],
    "lexBadge": "Verb Form I",
    "arLex": {
      "lisan": "<p class=\"font-bold text-primary text-base\">الهِدَايَةُ: الرَّشَادُ وَالدَّلَالَةُ بِلُطْفٍ.</p><p>وَمِنْهُ الهَدِيَّةُ لِأَنَّهَا تُقَرِّبُ القُلُوبَ، وَهَدَاهُ الطَّرِيقَ أَرْشَدَهُ إِلَيْهِ.</p>",
      "maqayis": "<p class=\"font-bold text-primary text-base\">الهاء والدال والياء: أَصْلَانِ: التَّقَدُّمُ لِلْإِرْشَادِ، وَالبَعْثُ بِاللُّطْفِ.</p><p>فَالْهَادِي هُوَ الَّذِي يُبَيِّنُ الطَّرِيقَ وَيُوَفِّقُ لِسُلُوكِهِ.</p>",
      "raghib": "<p class=\"font-bold text-primary text-base\">الهِدَايَةُ: دَلَالَةٌ بِلُطْفٍ عَلَى مَا يُوصِلُ إِلَى المَطْلُوبِ.</p><p>وَهِدَايَةُ اللَّهِ لِلْعَبْدِ إِنَارَةُ بَصِيرَتِهِ وَتَوْفِيقُهُ لِلْخَيْرِ.</p>"
    },
    "grammar": {
      "pos": "Verb (Form I)",
      "lemma": "هَدَى",
      "tiles": [
        {
          "label": "Tense",
          "value": "Imperfect"
        },
        {
          "label": "Mood",
          "value": "Jussive (Conditional)"
        },
        {
          "label": "Voice",
          "value": "Active"
        },
        {
          "label": "Person / Number",
          "value": "3rd Masc. Singular"
        }
      ]
    }
  }
};

export const lane: Partial<Record<string, LaneEntry>> = {
  "fansalakha": {
    "meta": "slx · Vol. 4, p. 1403 · Lane (vols 1–5)"
  },
  "akhlada": {
    "meta": "xld · Vol. 2, p. 784 · Lane (vols 1–5)",
    "entries": [
      {
        "title": "Entry IV: أَخْلَدَ (akhlada) — inf. n. إِخْلَادٌ",
        "content": [
          "“أَخْلَدَ إِلَى الأَرْضِ He inclined to the earth, or stayed long upon the earth; he remained stationary; or he cleaved heavily to the ground.”",
          "“Said of one who inclines to base earthly pleasures and the embellishments of mortal life: he lowered and demeaned himself.”",
          "“Abu-l-Najm says: ‘He bent down toward the earth, cleaving thereto as though bound.’”"
        ]
      }
    ]
  },
  "hawahu": {
    "meta": "hwy · Vol. 8, p. 3045 · Lane (vols 6–8)",
    "entries": [
      {
        "title": "Entry I: هَوَى (hawa) & النَّفْسِ هَوَاهَا",
        "content": [
          "“هَوَى الشَّيْءُ: It fell from a high place to a low place; it tumbled or plummeted downwards.”",
          "“الهَوَى: The love or desire of the soul; especially the passion that draws a man downward into error, so called because it causes its subject to fall into ruin in this world and the next.”"
        ]
      }
    ]
  },
  "alqawmu": {
    "meta": "qwm · Vol. 7, p. 2577 · Lane (vols 6–8)",
    "entries": [
      {
        "title": "Entry: قَوْمٌ (qawm) — inf. n. قِيَامٌ",
        "content": [
          "“قَوْمٌ A body of men standing together; a company or assembly of people, primarily men, standing up together to perform important affairs and maintain the society.”"
        ]
      }
    ]
  },
  "yazlimun": {
    "meta": "zlm · Vol. 5, p. 1920 · Lane (vols 1–5)",
    "entries": [
      {
        "title": "Entry I: ظَلَمَ (zalama) — inf. n. ظُلْمٌ",
        "content": [
          "“وَضْعُ الشَّيْءِ فِي غَيْرِ مَوْضِعِهِ: The putting of a thing in a place not its own; whether by adding to it or taking from it, or departing from its proper time or place.”",
          "“Transgression of bounds; injustice, darkness of intellect and heart.”"
        ]
      }
    ]
  },
  "yahdi": {
    "meta": "hdy · Vol. 8, p. 2901 · Lane (vols 6–8)",
    "entries": [
      {
        "title": "Entry I: هَدَى (hada) — inf. n. هُدًى & هِدَايَةٌ",
        "content": [
          "“هَدَاهُ الطَّرِيقَ: He showed him the way, or guided him along the path with gentleness and loving care.”",
          "“Etymologically allied to هَدِيَّةٌ (hadiyyah, a gift): guidance delivered without harsh compulsion as an honor and gift.”"
        ]
      }
    ]
  }
};

export const verses: Verse[] = [
  {
    "ref": "7:175",
    "end": "﴿١٧٥﴾",
    "translation": "“And recite to them the story of the one whom We gave Our signs, but he detached himself from them. So Satan pursued him, and he became one of those who went astray.”",
    "tokens": [
      {
        "key": "watlu",
        "ar": "وَاتْلُ"
      },
      {
        "key": "alayhim",
        "ar": "عَلَيْهِمْ"
      },
      {
        "key": "nabaa",
        "ar": "نَبَأَ"
      },
      {
        "key": "alladhi",
        "ar": "الَّذِي"
      },
      {
        "key": "ataynahu",
        "ar": "آتَيْنَاهُ"
      },
      {
        "key": "ayatina",
        "ar": "آيَاتِنَا"
      },
      {
        "key": "fansalakha",
        "ar": "فَانْسَلَخَ",
        "highlight": true
      },
      {
        "key": "minha",
        "ar": "مِنْهَا"
      },
      {
        "key": "faatbaahu",
        "ar": "فَأَتْبَعَهُ"
      },
      {
        "key": "shaytan",
        "ar": "الشَّيْطَانُ"
      },
      {
        "key": "fakana",
        "ar": "فَكَانَ"
      },
      {
        "key": "mina",
        "ar": "مِنَ"
      },
      {
        "key": "ghawin",
        "ar": "الْغَاوِينَ"
      }
    ]
  },
  {
    "ref": "7:176",
    "end": "﴿١٧٦﴾",
    "translation": "“If We had willed, We could have raised him through them, but he clung to the earth and pursued his desires. His example is like that of a dog: if you drive it away, it pants; and if you leave it alone, it still pants.”",
    "tokens": [
      {
        "key": "walaw",
        "ar": "وَلَوْ"
      },
      {
        "key": "shina",
        "ar": "شِئْنَا"
      },
      {
        "key": "larafanahu",
        "ar": "لَرَفَعْنَاهُ"
      },
      {
        "key": "biha",
        "ar": "بِهَا"
      },
      {
        "key": "walakinnahu",
        "ar": "وَلَٰكِنَّهُ"
      },
      {
        "key": "akhlada",
        "ar": "أَخْلَدَ",
        "highlight": true
      },
      {
        "key": "ila",
        "ar": "إِلَى"
      },
      {
        "key": "ard",
        "ar": "الْأَرْضِ"
      },
      {
        "key": "wattabaa",
        "ar": "وَاتَّبَعَ"
      },
      {
        "key": "hawahu",
        "ar": "هَوَاهُ",
        "highlight": true
      },
      {
        "key": "famathaluhu",
        "ar": "فَمَثَلُهُ"
      },
      {
        "key": "kamathali",
        "ar": "كَمَثَلِ"
      },
      {
        "key": "kalb",
        "ar": "الْكَلْبِ"
      },
      {
        "key": "in",
        "ar": "إِن"
      },
      {
        "key": "tahmil",
        "ar": "تَحْمِلْ"
      },
      {
        "key": "alayhi",
        "ar": "عَلَيْهِ"
      },
      {
        "key": "yalhath",
        "ar": "يَلْهَثْ"
      },
      {
        "key": "aw",
        "ar": "أَوْ"
      },
      {
        "key": "tatrukhu",
        "ar": "تَتْرُكْهُ"
      },
      {
        "key": "yalhath2",
        "ar": "يَلْهَثْ"
      }
    ]
  },
  {
    "ref": "7:177",
    "end": "﴿١٧٧﴾",
    "translation": "“How bad is the example of the people who denied Our signs and used to wrong their own souls.”",
    "tokens": [
      {
        "key": "saa",
        "ar": "سَاءَ"
      },
      {
        "key": "mathalan",
        "ar": "مَثَلًا"
      },
      {
        "key": "alqawmu",
        "ar": "الْقَوْمُ",
        "highlight": true
      },
      {
        "key": "alladhina",
        "ar": "الَّذِينَ"
      },
      {
        "key": "kadhdhabu",
        "ar": "كَذَّبُوا"
      },
      {
        "key": "biayatina",
        "ar": "بِآيَاتِنَا"
      },
      {
        "key": "waanfusahum",
        "ar": "وَأَنْفُسَهُمْ"
      },
      {
        "key": "kanu",
        "ar": "كَانُوا"
      },
      {
        "key": "yazlimun",
        "ar": "يَظْلِمُونَ",
        "highlight": true
      }
    ]
  },
  {
    "ref": "7:178",
    "end": "﴿١٧٨﴾",
    "translation": "“Whoever Allah guides is rightly guided; and whoever He allows to stray, they are the true losers.”",
    "tokens": [
      {
        "key": "man",
        "ar": "مَنْ"
      },
      {
        "key": "yahdi",
        "ar": "يَهْدِ",
        "highlight": true
      },
      {
        "key": "allahu",
        "ar": "اللَّهُ"
      },
      {
        "key": "fahuwa",
        "ar": "فَهُوَ"
      },
      {
        "key": "almuhtadi",
        "ar": "الْمُهْتَدِي"
      },
      {
        "key": "waman",
        "ar": "وَمَنْ"
      },
      {
        "key": "yudlil",
        "ar": "يُضْلِلْ"
      },
      {
        "key": "faulaika",
        "ar": "فَأُولَٰئِكَ"
      },
      {
        "key": "humu",
        "ar": "هُمُ"
      },
      {
        "key": "alkhasirun",
        "ar": "الْخَاسِرُونَ"
      }
    ]
  }
];

export const coreWords: { key: string; ar: string; label: string }[] = [
  {
    "key": "fansalakha",
    "ar": "فَانْسَلَخَ",
    "label": "detach"
  },
  {
    "key": "akhlada",
    "ar": "أَخْلَدَ",
    "label": "cling to earth"
  },
  {
    "key": "hawahu",
    "ar": "هَوَاهُ",
    "label": "vain desires"
  },
  {
    "key": "yazlimun",
    "ar": "يَظْلِمُونَ",
    "label": "wrong oneself"
  },
  {
    "key": "yahdi",
    "ar": "يَهْدِ",
    "label": "guides gently"
  }
];

export const fansalakhaLaneHtml: string = "<div class=\"space-y-4 font-serif-body text-[13px] leading-relaxed text-charcoal\">\n              <div class=\"space-y-2\">\n                <div class=\"flex items-center justify-between\">\n                  <div class=\"flex items-center gap-1.5\">\n                    <span class=\"text-[11px] font-sans px-2 py-0.5 rounded border border-border-gold/50 bg-[#F7F4E7] text-charcoal-muted font-medium\">verb</span>\n                    <span class=\"text-[11px] font-sans px-2 py-0.5 rounded border border-border-gold/50 bg-[#F7F4E7] text-charcoal-muted font-medium\">form I</span>\n                  </div>\n                  <span class=\"font-arabic text-[32px] text-charcoal font-bold leading-none\">سَلَخَ</span>\n                </div>\n                <p class=\"pt-1\">, (S, A, Msb, K, &amp;c.,) aor. <span class=\"font-arabic text-base\">سَلَخَ</span> , (S, K, [as in the Kur xxxvi. 37,]) or <span class=\"font-arabic text-base\">سَلِخَ</span> , (Msb, [but this I find in no other lexicon,]) and <span class=\"font-arabic text-base\">سَلُخَ</span> , (S, Msb, K,) inf. n. <span class=\"font-arabic text-base\">سَلْخٌ</span>, (S, Msb,) <span class=\"italic\">He stripped off</span> (S, K) <span class=\"italic\">the hide, or skin, of a sheep or goat:</span> (S:) <span class=\"italic\">or he skinned a sheep or goat.</span> (A, Msb.) And <span class=\"font-arabic text-base\">سُلِخَ جِلْدُهَا</span> [<span class=\"italic\">Its skin was stripped off</span>]. (A.) One does not say of a camel, <span class=\"font-arabic text-base\">سَلَخْتُ جِلْدَهُ</span>; but <span class=\"font-arabic text-base\">كَشَطْتُهُ</span>, and <span class=\"font-arabic text-base\">نَجَوْتُهُ</span>, and <span class=\"font-arabic text-base\">أَنْجَيْتُهُ</span>. (Msb.)</p>\n              </div>\n              <hr class=\"border-border-gold/40 my-3\">\n              <div class=\"space-y-2\">\n                <p>[Hence,] (assumed tropical:) <span class=\"italic\">He pulled off or stripped off</span> [a garment]. (K, TA.) You say of a woman, <span class=\"font-arabic text-base\">سَلَخَتْ دِرْعَهَا</span>, (S, TA,) and <span class=\"font-arabic text-base\">سَلَخَتْ عَنْهَا دِرْعَهَا</span>, (A, TA,) (tropical:) <span class=\"italic\">She pulled off her shift; stripped it off.</span> (S, TA.)</p>\n              </div>\n              <hr class=\"border-border-gold/40 my-3\">\n              <div class=\"space-y-3\">\n                <p>And [hence,] <span class=\"font-arabic text-base\">سَلَخَ الشَّهْرَ</span>, (S, A, Msb,) or <span class=\"font-arabic text-base\">شَهْرَهُ</span>, (K,) aor. <span class=\"font-arabic text-base\">سَلَخَ</span> (L, Msb) and <span class=\"font-arabic text-base\">سَلُخَ</span> , (L,) inf. n. <span class=\"font-arabic text-base\">سَلْخٌ</span> and <span class=\"font-arabic text-base\">سُلُوخٌ</span>, (L, Msb,) (tropical:) <span class=\"italic\">He passed the month, or his month;</span> (S, K, TA;) <span class=\"italic\">came to the end of it.</span> (S, A, Msb, K.) <span class=\"font-arabic text-base\">سَلَخْنَا الشَّهْرَ</span> means (tropical:) <span class=\"italic\">We passed forth from the month; having pulled off from ourselves every night one thirtieth part until the nights were complete, when we pulled off from ourselves all of it:</span> and <span class=\"font-arabic text-base\">أَهْلَلْنَا هِلَالَ شَهْرِ كَذَا</span> means “ <span class=\"italic\">We entered upon</span> [the period of the new moon of] <span class=\"italic\">such a month; clothing ourselves with it and increasing the clothing of ourselves therewith until the passing of the half of it:</span> ” <span class=\"italic\">then we pull off from ourselves</span> [by degrees] <span class=\"italic\">the whole of it: hence a verse cited voce</span> <span class=\"font-arabic text-base\">جُمَادَى</span>. (T, TA.) And one says of God, <span class=\"font-arabic text-base\">سَلَخَ النَّهَارَ مِنَ اللَّيْلِ</span> (tropical:) <span class=\"italic\">He drew forth gently the day from the night:</span> (K, TA:) or <span class=\"italic\">He separated the day from the night.</span> (Jel in xxxvi. 37.)</p>\n                <p class=\"text-charcoal-muted pt-1\">See also 7, in three places.</p>\n              </div>\n              <hr class=\"border-border-gold/40 my-3\">\n              <div class=\"space-y-3\">\n                <p><span class=\"font-arabic text-base\">سَلَخَ الحَرُّ جِلْدَ الإِنْسَانِ</span> and [in an intensive sense] ↓ <span class=\"font-arabic text-base\">سلّخهُ</span> (assumed tropical:) [<span class=\"italic\">The heat made the skin of the man to peel off; or excoriated the man</span>]. (TA.) And <span class=\"font-arabic text-base\">سَلَخَ الجَرَبُ جِلْدَهُ</span> (tropical:) [<span class=\"italic\">The mange, or scab, excoriated him</span>, i. e., a camel]: (A, TA:) [and so <span class=\"font-arabic text-base\">سَلَخَهُ</span> without the mention of the skin:] see <span class=\"font-arabic text-base\">سَالِخٌ</span>. And <span class=\"font-arabic text-base\">سُلِخَ الظَّلِيمُ</span> (assumed tropical:) <span class=\"italic\">The ostrich had a disease in his feathers</span> [app. such as caused many of them to fall off]. (TA.)</p>\n                <p><span class=\"font-arabic text-base\">سَلَخَ النَّبَاتُ</span> (assumed tropical:) [<span class=\"italic\">The plant shed its foliage, and then became altogether green again:</span> (see <span class=\"font-arabic text-base\">سَالِخٌ</span>:) or] <span class=\"italic\">the plant became green again after having dried up.</span> (M, K.)</p>\n                <p><span class=\"font-arabic text-base\">فَسَلَخُوا مَوْضِعَ المَآءِ كَمَا يُسْلَخُ الإِهَابُ فَخَرَجَ المَآءُ</span>, in a trad. respecting Solomon and the <span class=\"font-arabic text-base\">هُدْهُد</span> [or hoopoe, i. e. (assumed tropical:) <span class=\"italic\">And they stripped off the surface of the place of the water, like as the hide is stripped off, and thereupon the water came forth</span>], means that they dug until they found the water. (TA.)</p>\n                <p><span class=\"font-arabic text-base\">سُلِخَ مِنْ بَطْنِ أُمِّهِ</span>, said of a child, means (assumed tropical:) <span class=\"italic\">He was drawn out from the belly of his mother.</span> (TA.)</p>\n                <p><span class=\"font-arabic text-base\">سَلْخُ الشِعْرِ</span> is (assumed tropical:) <span class=\"italic\">The substituting throughout the poetry, for the original words, other words synonymous therewith: what falls short of this is termed</span> <span class=\"font-arabic text-base\">مَسْخٌ</span>. (TA. [See Har p. 263.])</p>\n              </div>\n              <hr class=\"border-border-gold/40 my-3\">\n              <div class=\"space-y-3\">\n                <div class=\"flex items-center justify-between\">\n                  <div class=\"flex items-center gap-1.5\">\n                    <span class=\"text-[11px] font-sans px-2 py-0.5 rounded border border-border-gold/50 bg-[#F7F4E7] text-charcoal-muted font-medium\">verb</span>\n                    <span class=\"text-[11px] font-sans px-2 py-0.5 rounded border border-border-gold/50 bg-[#F7F4E7] text-charcoal-muted font-medium\">form VII</span>\n                  </div>\n                  <span class=\"font-arabic text-[26px] text-charcoal font-bold leading-none\">انسلخ جِلْدُهُ</span>\n                </div>\n                <p>and [in an intensive sense] ↓ <span class=\"font-arabic text-base\">تسلّخ</span> [<span class=\"italic\">His skin became stripped off:</span> and (assumed tropical:) <span class=\"italic\">he became excoriated by heat</span>]. (A, TA. [The latter meaning is indicated in the TA.])</p>\n                <p><span class=\"font-arabic text-base\">انسلخت الحَيَّةُ مِنْ قِشْرِهَا</span> [<span class=\"italic\">The serpent cast off, or divested itself of, its slough</span>]: (S:) and <span class=\"font-arabic text-base\">سَلَخَت الحَيَّةُ</span>, (L, K,) aor. <span class=\"font-arabic text-base\">سَلَخَ</span> , inf. n. <span class=\"font-arabic text-base\">سَلْخٌ</span>, (L,) [<span class=\"italic\">signifies the same, or</span>] <span class=\"italic\">the serpent withdrew itself from its slough:</span> (L, K:) and in like manner one says of any creeping thing: (L:) and one says of the serpent termed <span class=\"font-arabic text-base\">السَّالِخُ</span> [q. v.], <span class=\"font-arabic text-base\">جِلْدَهُ ↓ يَسْلَخُ</span> [<span class=\"italic\">He casts off his slough</span>]. (S.)</p>\n                <p>One says also of a man, <span class=\"font-arabic text-base\">انسلخ مِنْ ثِيَابِهِ</span> (assumed tropical:) [<span class=\"italic\">He became stripped, or divested, or he divested himself, of his clothes</span>]. (S.)</p>\n                <p>And <span class=\"font-arabic text-base\">انسلخ الشَّهْرُ</span> (S, A, Msb, K) <span class=\"font-arabic text-base\">مِنْ سَنَتِهِ</span> (S) (tropical:) <span class=\"italic\">The month passed, or passed away</span> [from its year]; (Msb, K, TA;) as also <span class=\"font-arabic text-base\">سَلَخَ</span>. (K.) And <span class=\"font-arabic text-base\">انسلخ النَّهَارُ مِنَ اللَّيْلِ</span> (S, A, K) (tropical:) <span class=\"italic\">The day became drawn forth gently from the night;</span> (K, TA;) <span class=\"italic\">came forth from the night so as not to leave with it aught of its light.</span> (TA.) [As used in this phrase and in others,] <span class=\"font-arabic text-base\">انسلخ مِنْهُ</span> means (assumed tropical:) <span class=\"italic\">It became altogether separated from it; quitted it entirely.</span> (MF.)</p>\n              </div>\n              <hr class=\"border-border-gold/40 my-3\">\n              <div class=\"space-y-2\">\n                <div class=\"flex items-center justify-between\">\n                  <div class=\"flex items-center gap-1.5\">\n                    <span class=\"text-[11px] font-sans px-2 py-0.5 rounded border border-border-gold/50 bg-[#F7F4E7] text-charcoal-muted font-medium\">verb</span>\n                    <span class=\"text-[11px] font-sans px-2 py-0.5 rounded border border-border-gold/50 bg-[#F7F4E7] text-charcoal-muted font-medium\">form IX</span>\n                  </div>\n                  <span class=\"font-arabic text-[26px] text-charcoal font-bold leading-none\">اسلّخ</span>\n                </div>\n                <p>, inf. n. <span class=\"font-arabic text-base\">اِسْلِخَاخٌ</span> <span class=\"italic\">He lay upon his side.</span> (K.)</p>\n              </div>\n            </div>";
