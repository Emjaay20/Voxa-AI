export interface ExamQuestion {
  id: string
  prompt: string
  options: string[]
  correctIndex: number
  explanation: string
  skill: "Grammar" | "Vocabulary" | "Reading" | "Speaking Strategy"
}

export interface ExamTrack {
  id: string
  language: string
  flag: string
  exams: string[]
  featuredExam: string
  targetScore: string
  description: string
  questions: ExamQuestion[]
}

export const EXAM_TRACKS: ExamTrack[] = [
  {
    id: "english-det-ielts",
    language: "English",
    flag: "🇬🇧",
    exams: ["Duolingo English Test (DET)", "IELTS Academic", "TOEFL iBT"],
    featuredExam: "DET / IELTS Academic",
    targetScore: "DET 140+ / IELTS 7.5+",
    description: "Timed academic clarity, filler-word elimination, precision vocabulary, and structured responses.",
    questions: [
      {
        id: "en-q1",
        skill: "Vocabulary",
        prompt: "Which sentence best replaces filler-heavy phrasing in a timed DET or IELTS speaking response?",
        options: [
          "So, um, basically what I'm trying to say is that cloud systems are like really important for reliability.",
          "Distributed cloud systems improve reliability by isolating faults across independent nodes.",
          "You know, cloud systems, they kind of help when servers go down and stuff like that.",
          "I think maybe cloud systems are sort of good because of many different reasons.",
        ],
        correctIndex: 1,
        explanation: "Direct subject-verb phrasing with concrete terminology ('isolating faults', 'independent nodes') scores highest on lexical sophistication and fluency.",
      },
      {
        id: "en-q2",
        skill: "Speaking Strategy",
        prompt: "During a 90-second academic speaking prompt, what is the strongest way to open your answer?",
        options: [
          "Repeat the entire question word-for-word twice to buy time.",
          "Start with a clear 1-sentence thesis, then give two concise supporting reasons.",
          "List every background detail chronologically before mentioning your main point.",
          "Pause for 10 seconds and apologize for thinking.",
        ],
        correctIndex: 1,
        explanation: "Front-loading a 1-sentence thesis immediately establishes coherence and prevents rambling under time pressure.",
      },
      {
        id: "en-q3",
        skill: "Grammar",
        prompt: "Choose the grammatically accurate academic hedging sentence:",
        options: [
          "The results proves definitely that our algorithm is the best in the world.",
          "The results indicate that the proposed scheduler reduces tail latency under high concurrency.",
          "The results indicating that the proposed scheduler reduced tail latency.",
          "The results are indicate that our scheduler reduce latency.",
        ],
        correctIndex: 1,
        explanation: "Plural subject 'results' takes 'indicate', and calibrated academic language ('under high concurrency') reflects C1+ precision.",
      },
    ],
  },
  {
    id: "french-delf",
    language: "French",
    flag: "🇫🇷",
    exams: ["DELF B2", "DALF C1", "TCF", "TEF"],
    featuredExam: "DELF B2",
    targetScore: "B2 (≥ 70/100)",
    description: "Structured argumentation, logical connectors, formal academic register, and listening comprehension.",
    questions: [
      {
        id: "fr-q1",
        skill: "Grammar",
        prompt: "Complétez : « Il est indispensable que le candidat ___ son projet de recherche clairement. »",
        options: ["présente", "présentera", "a présenté", "présentait"],
        correctIndex: 0,
        explanation: "« Il est indispensable que » requires the present subjunctive: « présente ».",
      },
      {
        id: "fr-q2",
        skill: "Vocabulary",
        prompt: "Which connector best introduces a contrasting argument in a DELF B2 essay?",
        options: ["Par conséquent", "En revanche", "Tout d'abord", "Autrement dit"],
        correctIndex: 1,
        explanation: "« En revanche » means 'on the other hand / by contrast', ideal for balanced B2 argumentation.",
      },
      {
        id: "fr-q3",
        skill: "Reading",
        prompt: "In a French doctoral application, « un contrat doctoral » refers to:",
        options: [
          "A paid 3-year doctoral research employment contract in France",
          "A short summer language certificate",
          "An undergraduate exchange visa",
          "A library membership fee",
        ],
        correctIndex: 0,
        explanation: "A « contrat doctoral » is the standard salaried PhD research contract at French universities and research institutes.",
      },
    ],
  },
  {
    id: "german-goethe",
    language: "German",
    flag: "🇩🇪",
    exams: ["Goethe-Zertifikat B1", "TestDaF", "telc Deutsch B1/B2"],
    featuredExam: "Goethe-Zertifikat B1",
    targetScore: "B1 Pass (≥ 60%)",
    description: "German word order (V2 & subordinate clauses), everyday & campus communication, and reading comprehension.",
    questions: [
      {
        id: "de-q1",
        skill: "Grammar",
        prompt: "Choose the correct word order after « weil »: « Ich lerne Deutsch, weil ... »",
        options: [
          "ich möchte in München forschen.",
          "ich in München forschen möchte.",
          "möchte ich in München forschen.",
          "in München ich forschen möchte.",
        ],
        correctIndex: 1,
        explanation: "« weil » introduces a subordinate clause, sending the conjugated modal verb (« möchte ») to the very end.",
      },
      {
        id: "de-q2",
        skill: "Grammar",
        prompt: "Complete with the correct verb-second order: « Nächstes Jahr ___ ich meine Promotion. »",
        options: ["ich beginne", "beginne", "beginnen", "begonnen"],
        correctIndex: 1,
        explanation: "Because « Nächstes Jahr » occupies position 1, the conjugated verb « beginne » must immediately follow in position 2.",
      },
      {
        id: "de-q3",
        skill: "Vocabulary",
        prompt: "Which German word means 'research institute' (e.g., Fraunhofer or Max Planck)?",
        options: ["Das Forschungsinstitut", "Das Wörterbuch", "Die Fahrkarte", "Der Bahnhof"],
        correctIndex: 0,
        explanation: "« Forschung » (research) + « Institut » (institute) = « Das Forschungsinstitut ».",
      },
    ],
  },
  {
    id: "mandarin-hsk",
    language: "Mandarin Chinese",
    flag: "🇨🇳",
    exams: ["HSK 2", "HSK 3", "HSKK"],
    featuredExam: "HSK 2–3",
    targetScore: "HSK 2–3 (≥ 180/300)",
    description: "Core Pinyin comprehension, essential characters, polite academic introductions, and daily scenarios.",
    questions: [
      {
        id: "zh-q1",
        skill: "Vocabulary",
        prompt: "What does « 我想申请奖学金 » (Wǒ xiǎng shēnqǐng jiǎngxuéjīn) mean?",
        options: [
          "I want to apply for a scholarship.",
          "I already graduated last year.",
          "Where is the train station?",
          "Please give me a cup of tea.",
        ],
        correctIndex: 0,
        explanation: "« 想 » (want to) + « 申请 » (apply for) + « 奖学金 » (scholarship).",
      },
      {
        id: "zh-q2",
        skill: "Grammar",
        prompt: "Which particle is used to ask a yes/no question in Mandarin?",
        options: ["的 (de)", "吗 (ma)", "了 (le)", "在 (zài)"],
        correctIndex: 1,
        explanation: "Adding « 吗 » (ma) at the end of a statement turns it into a yes/no question.",
      },
      {
        id: "zh-q3",
        skill: "Vocabulary",
        prompt: "Which term means 'PhD / Doctorate'?",
        options: ["博士 (bóshì)", "医生 (yīshēng)", "老师 (lǎoshī)", "朋友 (péngyou)"],
        correctIndex: 0,
        explanation: "« 博士 » (bóshì) means Doctor of Philosophy (PhD); « 医生 » is a medical doctor.",
      },
    ],
  },
  {
    id: "arabic-alpt",
    language: "Arabic",
    flag: "🇸🇦",
    exams: ["ALPT", "CEFR A2 Proficiency"],
    featuredExam: "Arabic A2 / ALPT",
    targetScore: "A2 Functional Fluency",
    description: "Polite formal greetings, academic self-introduction, everyday navigation in Gulf universities.",
    questions: [
      {
        id: "ar-q1",
        skill: "Vocabulary",
        prompt: "What does « هندسة الحاسوب » (handasat al-ḥāsūb) mean?",
        options: [
          "Computer Engineering",
          "Mechanical Drawing",
          "Modern History",
          "University Library",
        ],
        correctIndex: 0,
        explanation: "« هندسة » (engineering) + « الحاسوب » (the computer) = Computer Engineering.",
      },
      {
        id: "ar-q2",
        skill: "Vocabulary",
        prompt: "Which phrase is the standard polite response meaning 'Pleased to meet you'?",
        options: ["تشرفت بمعرفتك", "مع السلامة", "كم الساعة", "أين المكتبة"],
        correctIndex: 0,
        explanation: "« تشرفت بمعرفتك » (tasharraftu bi-maʿrifatik) is universally used in formal and academic introductions.",
      },
    ],
  },
]
