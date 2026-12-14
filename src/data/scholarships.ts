export type LanguageLevel = "None" | "A1" | "A2" | "B1" | "B2" | "C1" | "HSK 1" | "HSK 2" | "HSK 3" | "HSK 5"

export interface ScholarProfile {
  fullName: string
  nationality: string
  highestDegree: string
  cgpa: number
  cgpaScale: number
  detScore: number
  frenchLevel: LanguageLevel
  germanLevel: LanguageLevel
  mandarinLevel: LanguageLevel
  arabicLevel: LanguageLevel
  targetDegree: "PhD" | "M.Sc." | "Postdoc"
  researchInterests: string
}

export interface ScholarshipOpportunity {
  id: string
  name: string
  country: string
  flag: string
  hostInstitutions: string[]
  fundingSummary: string
  minCgpaNormalized: number // out of 5.0
  minDetScore: number
  primaryLanguage: "English" | "French" | "German" | "Mandarin"
  recommendedLocalLanguage: "Arabic" | "German" | "Mandarin" | "French" | "None"
  recommendedLocalLevel: string
  languageNote: string
  typicalWindow: string
  officialUrl: string
  lastVerified: string
  tags: string[]
}

export const DEFAULT_SCHOLAR_PROFILE: ScholarProfile = {
  fullName: "Yusuf Abubakar Saka",
  nationality: "Nigerian",
  highestDegree: "M.Eng. Computer Engineering (Distinction)",
  cgpa: 4.84,
  cgpaScale: 5.0,
  detScore: 140,
  frenchLevel: "A2",
  germanLevel: "A1",
  mandarinLevel: "None",
  arabicLevel: "A1",
  targetDegree: "PhD",
  researchInterests: "Computer systems, AI, cloud infrastructure, software engineering",
}

export const SCHOLARSHIPS: ScholarshipOpportunity[] = [
  {
    id: "kfupm-phd",
    name: "KFUPM PhD Fellowship",
    country: "Saudi Arabia",
    flag: "🇸🇦",
    hostInstitutions: ["King Fahd University of Petroleum & Minerals (KFUPM)"],
    fundingSummary: "Full tuition waiver, monthly stipend, on-campus housing, medical care, and research support.",
    minCgpaNormalized: 3.75,
    minDetScore: 120,
    primaryLanguage: "English",
    recommendedLocalLanguage: "Arabic",
    recommendedLocalLevel: "A2 (optional — integration & networking)",
    languageNote: "Published PhD English requirement accepts DET ≥ 120 (or IELTS ≥ 6.5 / TOEFL iBT ≥ 80). Arabic is not required for admission but strengthens local networking.",
    typicalWindow: "Fall & Spring intake cycles (check portal for exact cutoff)",
    officialUrl: "https://admissions.kfupm.edu.sa/",
    lastVerified: "2026-12-14",
    tags: ["Computer Engineering", "AI", "Cloud Systems", "English-taught"],
  },
  {
    id: "daad-doctoral",
    name: "DAAD Research Grants — Doctoral Programmes",
    country: "Germany",
    flag: "🇩🇪",
    hostInstitutions: ["TU Munich (TUM)", "RWTH Aachen", "KIT", "Max Planck Institutes", "Fraunhofer Institutes"],
    fundingSummary: "Monthly doctoral stipend, travel allowance, health/accident insurance, and preparatory German course.",
    minCgpaNormalized: 3.8,
    minDetScore: 115,
    primaryLanguage: "English",
    recommendedLocalLanguage: "German",
    recommendedLocalLevel: "B1 (strengthens integration & motivation)",
    languageNote: "DAAD accepts English proficiency when English is the working language of the German host institute; German B1 strengthens motivation and daily research integration.",
    typicalWindow: "Annual autumn deadlines (verify country-specific DAAD portal)",
    officialUrl: "https://www.daad.de/en/studying-in-germany/scholarships/daad-funding-programmes/",
    lastVerified: "2026-12-14",
    tags: ["Engineering", "AI", "Systems", "Research Institutes"],
  },
  {
    id: "csc-china",
    name: "Chinese Government Scholarship (CSC)",
    country: "China",
    flag: "🇨🇳",
    hostInstitutions: ["Tsinghua University", "Zhejiang University", "Shanghai Jiao Tong (SJTU)", "USTC"],
    fundingSummary: "Full tuition, accommodation or housing subsidy, monthly PhD stipend, and comprehensive medical insurance.",
    minCgpaNormalized: 3.7,
    minDetScore: 115,
    primaryLanguage: "English",
    recommendedLocalLanguage: "Mandarin",
    recommendedLocalLevel: "HSK 2–3 (daily life) / HSK 5 (Chinese-taught)",
    languageNote: "English-taught doctoral tracks accept English proficiency evidence; Chinese-taught doctoral tracks typically require HSK 5.",
    typicalWindow: "November – March for following September intake",
    officialUrl: "https://www.campuschina.org/",
    lastVerified: "2026-12-14",
    tags: ["Computer Systems", "Electronics", "AI", "English & Chinese tracks"],
  },
  {
    id: "eiffel-france",
    name: "Eiffel Excellence Scholarship & French Doctoral Contracts",
    country: "France",
    flag: "🇫🇷",
    hostInstitutions: ["French Grandes Écoles", "CNRS Laboratories", "INRIA", "Université Paris-Saclay"],
    fundingSummary: "Monthly fellowship allowance (or salaried 3-year contrat doctoral), international transport, and social coverage.",
    minCgpaNormalized: 4.0,
    minDetScore: 120,
    primaryLanguage: "English",
    recommendedLocalLanguage: "French",
    recommendedLocalLevel: "B2 (strongly advantageous for France & Francophone Canada/Belgium)",
    languageNote: "Many computer science labs operate in English, while French B2 unlocks broader doctoral contracts, teaching duties, and Francophone collaborations.",
    typicalWindow: "Autumn institutional nomination (Eiffel) / Rolling (doctoral contracts)",
    officialUrl: "https://www.campusfrance.org/en/france-excellence-eiffel-scholarship-program",
    lastVerified: "2026-12-14",
    tags: ["AI", "Distributed Systems", "Francophone", "PhD"],
  },
  {
    id: "kaust-phd",
    name: "KAUST Fellowship (PhD)",
    country: "Saudi Arabia",
    flag: "🇸🇦",
    hostInstitutions: ["King Abdullah University of Science and Technology (KAUST)"],
    fundingSummary: "Full tuition, generous annual living stipend, campus housing, medical/dental coverage, and relocation support.",
    minCgpaNormalized: 4.0,
    minDetScore: 120,
    primaryLanguage: "English",
    recommendedLocalLanguage: "Arabic",
    recommendedLocalLevel: "A2 (optional — local culture)",
    languageNote: "English is the sole language of instruction; verify current IELTS/TOEFL/DET acceptance policy on the official KAUST admissions portal.",
    typicalWindow: "Fall intake (rolling review through winter)",
    officialUrl: "https://admissions.kaust.edu.sa/",
    lastVerified: "2026-12-14",
    tags: ["AI", "Cloud Infrastructure", "Computer Science", "Full Funding"],
  },
]

export interface EligibilityResult {
  status: "eligible" | "boost" | "review"
  label: string
  cgpaMet: boolean
  englishMet: boolean
  localLanguageAction: string | null
  learnLanguageCode: "en" | "fr" | "de" | "zh" | "ar"
}

export function evaluateEligibility(
  profile: ScholarProfile,
  scholarship: ScholarshipOpportunity
): EligibilityResult {
  const normalizedCgpa = profile.cgpaScale > 0 ? (profile.cgpa / profile.cgpaScale) * 5.0 : 0
  const cgpaMet = normalizedCgpa >= scholarship.minCgpaNormalized
  const englishMet = profile.detScore >= scholarship.minDetScore

  let localLanguageAction: string | null = null
  let learnLanguageCode: "en" | "fr" | "de" | "zh" | "ar" = "en"

  if (scholarship.recommendedLocalLanguage === "German") {
    learnLanguageCode = "de"
    if (profile.germanLevel === "None" || profile.germanLevel === "A1" || profile.germanLevel === "A2") {
      localLanguageAction = `Build German toward B1 (currently ${profile.germanLevel}) to strengthen integration & DAAD profile.`
    }
  } else if (scholarship.recommendedLocalLanguage === "French") {
    learnLanguageCode = "fr"
    if (profile.frenchLevel === "None" || profile.frenchLevel === "A1" || profile.frenchLevel === "A2" || profile.frenchLevel === "B1") {
      localLanguageAction = `Advance French from ${profile.frenchLevel} to B2 for Eiffel & Francophone doctoral contracts.`
    }
  } else if (scholarship.recommendedLocalLanguage === "Mandarin") {
    learnLanguageCode = "zh"
    if (profile.mandarinLevel === "None" || profile.mandarinLevel === "A1") {
      localLanguageAction = `Start Mandarin toward HSK 2–3 (currently ${profile.mandarinLevel}) for campus life & CSC tracks.`
    }
  } else if (scholarship.recommendedLocalLanguage === "Arabic") {
    learnLanguageCode = "ar"
    if (profile.arabicLevel === "None" || profile.arabicLevel === "A1") {
      localLanguageAction = `Practice Arabic to A2 (currently ${profile.arabicLevel}) for networking & daily life in Saudi Arabia.`
    }
  }

  if (cgpaMet && englishMet && !localLanguageAction) {
    return { status: "eligible", label: "Strong Match", cgpaMet, englishMet, localLanguageAction, learnLanguageCode }
  }
  if (cgpaMet && englishMet) {
    return { status: "eligible", label: "Eligible Now · Language Boost", cgpaMet, englishMet, localLanguageAction, learnLanguageCode }
  }
  if (cgpaMet || englishMet) {
    return { status: "boost", label: "Close Match — Strengthen Profile", cgpaMet, englishMet, localLanguageAction, learnLanguageCode }
  }
  return { status: "review", label: "Review Requirements", cgpaMet, englishMet, localLanguageAction, learnLanguageCode }
}
