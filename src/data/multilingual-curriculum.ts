export type LanguageCode = "en" | "fr" | "de" | "zh" | "ar"

export interface Flashcard {
  id: string
  term: string
  transliteration?: string
  translation: string
  context: string
  category: "Academic" | "Daily" | "Interview" | "Engineering"
}

export interface GrammarPoint {
  id: string
  title: string
  explanation: string
  example: string
  translation: string
}

export interface RoleplayScenario {
  id: string
  title: string
  partnerRole: string
  openingLine: string
  openingTranslation: string
  coachingFocus: string
}

export interface LanguageTrack {
  code: LanguageCode
  name: string
  nativeName: string
  flag: string
  speechLang: string
  target2027: string
  currentBaseline: string
  strategicImportance: string
  dailyMinutes: number
  scheduleSlot: string
  rtl?: boolean
  flashcards: Flashcard[]
  grammar: GrammarPoint[]
  roleplays: RoleplayScenario[]
}

export const LANGUAGE_TRACKS: LanguageTrack[] = [
  {
    code: "en",
    name: "English",
    nativeName: "English",
    flag: "🇬🇧",
    speechLang: "en-GB",
    target2027: "Maintain C1+",
    currentBaseline: "DET 140/160 (C1)",
    strategicImportance: "International research, publications, PhD interviews, and global scholarships",
    dailyMinutes: 15,
    scheduleSlot: "8:15–8:30 pm (AI Conversation & Revision)",
    flashcards: [
      {
        id: "en-1",
        term: "Research gap",
        translation: "An unanswered question or limitation in existing literature",
        context: "My M.Eng. thesis addressed a clear research gap in low-latency edge orchestration.",
        category: "Academic",
      },
      {
        id: "en-2",
        term: "Empirical validation",
        translation: "Testing a hypothesis through measurable experiments or observation",
        context: "We performed empirical validation across three cloud regions to measure tail latency.",
        category: "Engineering",
      },
      {
        id: "en-3",
        term: "Trade-off analysis",
        translation: "Comparing competing engineering constraints such as cost, speed, and reliability",
        context: "In our architecture review, I presented a trade-off analysis between consistency and throughput.",
        category: "Interview",
      },
      {
        id: "en-4",
        term: "Concise framing",
        translation: "Stating the main answer first before giving supporting evidence",
        context: "Using concise framing eliminates filler words during timed speaking exams.",
        category: "Interview",
      },
    ],
    grammar: [
      {
        id: "en-g1",
        title: "Signposting complex answers (PREP structure)",
        explanation: "Lead with your Point, give the Reason, support with an Example, and restate the Point to stay concise without filler words.",
        example: "I chose distributed systems because reliability scales impact; for instance, AetherHost automates zero-downtime deployments.",
        translation: "Structured academic speaking pattern for DET, IELTS, and PhD interviews.",
      },
      {
        id: "en-g2",
        title: "Hedging in academic claims",
        explanation: "Use calibrated verbs (suggests, indicates, demonstrates under X conditions) rather than absolute claims.",
        example: "Our preliminary benchmarks indicate a 28% reduction in cold-start latency.",
        translation: "Signals research maturity to doctoral admissions committees.",
      },
    ],
    roleplays: [
      {
        id: "en-r1",
        title: "PhD Scholarship Interview",
        partnerRole: "Admissions Committee Chair",
        openingLine: "Good morning. Your engineering background is strong—what specific research problem do you want to solve in your PhD?",
        openingTranslation: "English academic interview practice focusing on clarity and zero filler words.",
        coachingFocus: "Answer in 60–90 seconds with a clear thesis, method, and expected contribution.",
      },
      {
        id: "en-r2",
        title: "Pitching AetherHost to Technical Reviewers",
        partnerRole: "Cloud Infrastructure Reviewer",
        openingLine: "How does your deployment architecture handle zero-downtime cutovers and health verification?",
        openingTranslation: "Technical communication drill for systems engineering.",
        coachingFocus: "Keep pacing steady (130–150 WPM) and use concrete architectural terms.",
      },
    ],
  },
  {
    code: "fr",
    name: "French",
    nativeName: "Français",
    flag: "🇫🇷",
    speechLang: "fr-FR",
    target2027: "B2",
    currentBaseline: "A2 Foundation",
    strategicImportance: "France (Eiffel Scholarship), Canada, Belgium, and international organisations",
    dailyMinutes: 20,
    scheduleSlot: "6:25–6:45 am",
    flashcards: [
      {
        id: "fr-1",
        term: "La soutenance de thèse",
        transliteration: "lah soo-teh-nahns duh tehz",
        translation: "Thesis defense",
        context: "Je prépare ma soutenance de recherche en génie informatique.",
        category: "Academic",
      },
      {
        id: "fr-2",
        term: "L'informatique en nuage",
        transliteration: "lan-for-mah-teek ahn nwahzh",
        translation: "Cloud computing",
        context: "Mes travaux portent sur l'informatique en nuage et les systèmes distribués.",
        category: "Engineering",
      },
      {
        id: "fr-3",
        term: "Une bourse d'excellence",
        transliteration: "oon boors dek-seh-lahns",
        translation: "Excellence scholarship",
        context: "Je souhaite postuler à une bourse d'excellence pour mon doctorat.",
        category: "Interview",
      },
      {
        id: "fr-4",
        term: "Par conséquent",
        transliteration: "par kon-say-kahn",
        translation: "Consequently / Therefore",
        context: "Les résultats sont prometteurs ; par conséquent, nous étendons l'expérience.",
        category: "Academic",
      },
    ],
    grammar: [
      {
        id: "fr-g1",
        title: "Connecteurs logiques for B2 (DELF)",
        explanation: "Link arguments smoothly using « tout d'abord » (first), « en outre » (furthermore), « cependant » (however), and « en somme » (in summary).",
        example: "Tout d'abord, ce laboratoire excelle en IA ; en outre, ses collaborations industrielles sont uniques.",
        translation: "First, this lab excels in AI; furthermore, its industry collaborations are unique.",
      },
      {
        id: "fr-g2",
        title: "Subjonctif after expressions of necessity",
        explanation: "Use the subjunctive after « il faut que » or « il est essentiel que » in formal academic writing and speaking.",
        example: "Il est essentiel que le système soit résilient face aux pannes.",
        translation: "It is essential that the system be resilient against failures.",
      },
    ],
    roleplays: [
      {
        id: "fr-r1",
        title: "Entretien avec un directeur de thèse",
        partnerRole: "Professeur d'université (France)",
        openingLine: "Bonjour Yusuf. Pouvez-vous présenter votre parcours et expliquer pourquoi vous souhaitez rejoindre notre équipe ?",
        openingTranslation: "Hello Yusuf. Can you present your background and explain why you want to join our team?",
        coachingFocus: "Use formal « vous » consistently and connect two logical points with B2 connectors.",
      },
    ],
  },
  {
    code: "de",
    name: "German",
    nativeName: "Deutsch",
    flag: "🇩🇪",
    speechLang: "de-DE",
    target2027: "B1",
    currentBaseline: "Beginner (A1 start)",
    strategicImportance: "DAAD scholarships, TUM, RWTH Aachen, KIT, Max Planck & Fraunhofer institutes",
    dailyMinutes: 25,
    scheduleSlot: "6:00–6:25 am",
    flashcards: [
      {
        id: "de-1",
        term: "Die Forschung",
        transliteration: "dee FOR-shoong",
        translation: "Research",
        context: "Meine Forschung konzentriert sich auf künstliche Intelligenz und Cloud-Systeme.",
        category: "Academic",
      },
      {
        id: "de-2",
        term: "Das Promotionsstudium",
        transliteration: "dahs pro-moh-TSYOHNS-shtoo-dee-oom",
        translation: "Doctoral / PhD studies",
        context: "Ich möchte ein Promotionsstudium in Deutschland beginnen.",
        category: "Academic",
      },
      {
        id: "de-3",
        term: "Die Technische Informatik",
        transliteration: "dee TEKH-ni-sheh in-for-MAH-tik",
        translation: "Computer Engineering",
        context: "Ich habe einen Masterabschluss in Technischer Informatik.",
        category: "Engineering",
      },
      {
        id: "de-4",
        term: "Das Stipendium",
        transliteration: "dahs shtee-PEN-dee-oom",
        translation: "Scholarship / Fellowship",
        context: "Ich bewerbe mich um ein DAAD-Stipendium.",
        category: "Interview",
      },
    ],
    grammar: [
      {
        id: "de-g1",
        title: "Verb-second (V2) word order in main clauses",
        explanation: "In German main statements, the conjugated verb always occupies the second position—even when you start with a time or topic phrase.",
        example: "Im Jahr 2027 lerne ich intensiv Deutsch für meine Promotion.",
        translation: "In 2027 I am learning German intensively for my PhD.",
      },
      {
        id: "de-g2",
        title: "Subordinate clauses with « weil » (verb-final)",
        explanation: "After « weil » (because) or « dass » (that), the conjugated verb moves to the very end of the clause.",
        example: "Ich wähle München, weil die Forschung dort international führend ist.",
        translation: "I choose Munich because the research there is internationally leading.",
      },
    ],
    roleplays: [
      {
        id: "de-r1",
        title: "Gespräch mit einem deutschen Professor",
        partnerRole: "German University Professor",
        openingLine: "Guten Morgen, Yusuf. Können Sie mir etwas über Ihre Forschung erzählen?",
        openingTranslation: "Good morning, Yusuf. Can you tell me something about your research?",
        coachingFocus: "Use formal « Sie », keep verbs in V2 position, and explain your M.Eng. focus simply.",
      },
    ],
  },
  {
    code: "zh",
    name: "Mandarin Chinese",
    nativeName: "中文",
    flag: "🇨🇳",
    speechLang: "zh-CN",
    target2027: "HSK 2–3",
    currentBaseline: "Beginner",
    strategicImportance: "CSC scholarships, Tsinghua, Zhejiang, SJTU, USTC, electronics & AI ecosystems",
    dailyMinutes: 15,
    scheduleSlot: "1:00–1:15 pm",
    flashcards: [
      {
        id: "zh-1",
        term: "计算机工程",
        transliteration: "jìsuànjī gōngchéng",
        translation: "Computer Engineering",
        context: "我的专业是计算机工程。(Wǒ de zhuānyè shì jìsuànjī gōngchéng.)",
        category: "Engineering",
      },
      {
        id: "zh-2",
        term: "人工智能",
        transliteration: "réngōng zhìnéng",
        translation: "Artificial Intelligence",
        context: "我对人工智能和云计算很感兴趣。",
        category: "Engineering",
      },
      {
        id: "zh-3",
        term: "奖学金",
        transliteration: "jiǎngxuéjīn",
        translation: "Scholarship",
        context: "我想申请中国政府奖学金。",
        category: "Academic",
      },
      {
        id: "zh-4",
        term: "请问，这个怎么点？",
        transliteration: "qǐngwèn, zhège zěnme diǎn?",
        translation: "Excuse me, how do I order this?",
        context: "Everyday dining phrase for navigating Beijing or Shanghai campuses.",
        category: "Daily",
      },
    ],
    grammar: [
      {
        id: "zh-g1",
        title: "Topic-Comment & « 是 » (shì) for introductions",
        explanation: "Mandarin has no verb conjugation for tense or person. Use « 是 » to link nouns (A is B) and « 很 » before adjectives.",
        example: "我是计算机工程师，我对系统架构很感兴趣。",
        translation: "I am a computer engineer; I am very interested in systems architecture.",
      },
      {
        id: "zh-g2",
        title: "Expressing intention with « 想 » (xiǎng)",
        explanation: "Place « 想 » directly before a verb to say you would like to do something.",
        example: "我想在中国攻读博士学位。",
        translation: "I would like to pursue a doctoral degree in China.",
      },
    ],
    roleplays: [
      {
        id: "zh-r1",
        title: "Ordering Food & Campus Introduction in Beijing",
        partnerRole: "Campus Host / Restaurant Staff",
        openingLine: "你好！欢迎来到北京。请问你是来这里读博士的吗？",
        openingTranslation: "Hello! Welcome to Beijing. Are you here to study for a PhD?",
        coachingFocus: "Practice clear four-tone contour on key words: nǐ hǎo, bóshì (PhD), jìsuànjī (computer).",
      },
    ],
  },
  {
    code: "ar",
    name: "Arabic",
    nativeName: "العربية",
    flag: "🇸🇦",
    speechLang: "ar-SA",
    target2027: "A2",
    currentBaseline: "Beginner",
    strategicImportance: "Saudi Arabia (KFUPM, KAUST), Qatar, UAE integration and networking",
    dailyMinutes: 15,
    scheduleSlot: "8:00–8:15 pm",
    rtl: true,
    flashcards: [
      {
        id: "ar-1",
        term: "هندسة الحاسوب",
        transliteration: "handasat al-ḥāsūb",
        translation: "Computer Engineering",
        context: "تخصصي هو هندسة الحاسوب والذكاء الاصطناعي.",
        category: "Engineering",
      },
      {
        id: "ar-2",
        term: "البحث العلمي",
        transliteration: "al-baḥth al-ʿilmī",
        translation: "Scientific research",
        context: "أرغب في المساهمة في البحث العلمي في الجامعة.",
        category: "Academic",
      },
      {
        id: "ar-3",
        term: "الدكتوراه",
        transliteration: "ad-duktūrāh",
        translation: "Doctorate / PhD",
        context: "أتقدم لبرنامج الدكتوراه في جامعة الملك فهد.",
        category: "Academic",
      },
      {
        id: "ar-4",
        term: "تشرفت بمعرفتك",
        transliteration: "tasharraftu bi-maʿrifatik",
        translation: "Pleased to meet you",
        context: "Warm, respectful greeting for professors and colleagues in Saudi Arabia.",
        category: "Daily",
      },
    ],
    grammar: [
      {
        id: "ar-g1",
        title: "Nominal sentences (الجملة الاسمية)",
        explanation: "Arabic present-tense 'is/am/are' is omitted between a subject and predicate.",
        example: "أنا مهندس حاسوب من نيجيريا.",
        translation: "I [am] a computer engineer from Nigeria.",
      },
      {
        id: "ar-g2",
        title: "Construct state (الإضافة) for academic titles",
        explanation: "Two nouns placed together express 'of' without adding a preposition; the second noun takes « الـ » (the).",
        example: "جامعة الملك فهد للبترول والمعادن",
        translation: "King Fahd University of Petroleum and Minerals",
      },
    ],
    roleplays: [
      {
        id: "ar-r1",
        title: "Campus Networking in Dhahran (KFUPM)",
        partnerRole: "Faculty Colleague",
        openingLine: "أهلاً وسهلاً يوسف! كيف حالك؟ حدثني عن مجال بحثك.",
        openingTranslation: "Welcome Yusuf! How are you? Tell me about your research field.",
        coachingFocus: "Deliver a polite greeting and state your name, background, and research interest clearly.",
      },
    ],
  },
]

export const DAILY_SCHEDULE_2027 = [
  { id: "slot-de", time: "6:00–6:25 am", language: "German", code: "de" as LanguageCode, minutes: 25, focus: "Core grammar, V2 sentences & Goethe B1 vocab" },
  { id: "slot-fr", time: "6:25–6:45 am", language: "French", code: "fr" as LanguageCode, minutes: 20, focus: "DELF B2 connectors, listening & academic speaking" },
  { id: "slot-zh", time: "1:00–1:15 pm", language: "Mandarin", code: "zh" as LanguageCode, minutes: 15, focus: "Pinyin tones, HSK 2–3 characters & daily phrases" },
  { id: "slot-ar", time: "8:00–8:15 pm", language: "Arabic", code: "ar" as LanguageCode, minutes: 15, focus: "Script fluency, polite greetings & A2 expressions" },
  { id: "slot-speak", time: "8:15–8:30 pm", language: "AI Conversation & Revision", code: "en" as LanguageCode, minutes: 15, focus: "Spaced repetition review + Voxa Speak voice drill" },
]

export const FUTURE_LANGUAGES = [
  { name: "Japanese", flag: "🇯🇵", exam: "JLPT", focus: "Robotics, embedded systems & automation" },
  { name: "Korean", flag: "🇰🇷", exam: "TOPIK", focus: "Semiconductors, AI & electronics" },
]
