import { LearnHub } from "@/features/learn/components/LearnHub"
import type { LanguageCode } from "@/data/multilingual-curriculum"

export const metadata = {
  title: "Voxa Learn — Multilingual Curriculum",
  description:
    "Structured 2027 language tracks for English, French, German, Mandarin Chinese, and Arabic with spaced-repetition flashcards and roleplays.",
}

const VALID_LANGS = new Set<LanguageCode>(["en", "fr", "de", "zh", "ar"])

export default async function LearnPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>
}) {
  const params = await searchParams
  const lang = params.lang && VALID_LANGS.has(params.lang as LanguageCode)
    ? (params.lang as LanguageCode)
    : undefined

  return <LearnHub initialLanguage={lang} />
}
