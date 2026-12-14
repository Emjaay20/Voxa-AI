"use client"

import * as React from "react"
import Link from "next/link"
import {
  BookOpen,
  CalendarClock,
  CheckCircle2,
  Circle,
  Globe2,
  Mic,
  RotateCw,
  Sparkles,
  Volume2,
  ArrowRight,
} from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/cn"
import {
  DAILY_SCHEDULE_2027,
  FUTURE_LANGUAGES,
  LANGUAGE_TRACKS,
  type LanguageCode,
} from "@/data/multilingual-curriculum"

type CardConfidence = "again" | "good" | "easy"

const STORAGE_KEY_CARDS = "voxa_learn_cards_v1"
const STORAGE_KEY_DAILY = "voxa_learn_daily_v1"

export function LearnHub({ initialLanguage }: { initialLanguage?: LanguageCode }) {
  const [activeLang, setActiveLang] = React.useState<LanguageCode>(initialLanguage ?? "de")
  const [cardIndex, setCardIndex] = React.useState(0)
  const [flipped, setFlipped] = React.useState(false)
  const [cardRatings, setCardRatings] = React.useState<Record<string, CardConfidence>>({})
  const [completedSlots, setCompletedSlots] = React.useState<Record<string, boolean>>({})

  React.useEffect(() => {
    try {
      const savedCards = localStorage.getItem(STORAGE_KEY_CARDS)
      if (savedCards) setCardRatings(JSON.parse(savedCards))
      const todayKey = new Date().toISOString().slice(0, 10)
      const savedDaily = localStorage.getItem(`${STORAGE_KEY_DAILY}_${todayKey}`)
      if (savedDaily) setCompletedSlots(JSON.parse(savedDaily))
    } catch {
      // Ignore storage errors
    }
  }, [])

  const track = React.useMemo(
    () => LANGUAGE_TRACKS.find((t) => t.code === activeLang) ?? LANGUAGE_TRACKS[0],
    [activeLang]
  )

  const currentCard = track.flashcards[cardIndex % track.flashcards.length]

  const masteredInTrack = track.flashcards.filter(
    (c) => cardRatings[c.id] === "good" || cardRatings[c.id] === "easy"
  ).length
  const masteryPct = Math.round((masteredInTrack / track.flashcards.length) * 100)

  const completedMinutes = DAILY_SCHEDULE_2027.reduce(
    (acc, slot) => acc + (completedSlots[slot.id] ? slot.minutes : 0),
    0
  )
  const totalDailyMinutes = DAILY_SCHEDULE_2027.reduce((acc, s) => acc + s.minutes, 0)

  function selectLanguage(code: LanguageCode) {
    setActiveLang(code)
    setCardIndex(0)
    setFlipped(false)
  }

  function rateCard(rating: CardConfidence) {
    const next = { ...cardRatings, [currentCard.id]: rating }
    setCardRatings(next)
    try {
      localStorage.setItem(STORAGE_KEY_CARDS, JSON.stringify(next))
    } catch {
      // Ignore storage errors
    }
    setFlipped(false)
    setCardIndex((prev) => (prev + 1) % track.flashcards.length)
  }

  function toggleDailySlot(slotId: string) {
    const next = { ...completedSlots, [slotId]: !completedSlots[slotId] }
    setCompletedSlots(next)
    try {
      const todayKey = new Date().toISOString().slice(0, 10)
      localStorage.setItem(`${STORAGE_KEY_DAILY}_${todayKey}`, JSON.stringify(next))
    } catch {
      // Ignore storage errors
    }
  }

  function speakText(text: string, lang: string) {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = lang
    utterance.rate = 0.92
    window.speechSynthesis.speak(utterance)
  }

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="space-y-2">
          <Badge variant="secondary" className="gap-1.5">
            <Globe2 className="size-3.5" />
            Voxa Learn · 2027 Multilingual Roadmap
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight">Structured Language Tracks</h1>
          <p className="max-w-2xl text-muted-foreground">
            Build academic and conversational fluency across English, French, German, Mandarin, and Arabic with spaced-repetition flashcards, core grammar, and Voxa Speak roleplays.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/practice" className={cn(buttonVariants({ variant: "default" }), "gap-2")}>
            <Mic className="size-4" />
            Open Voxa Speak
          </Link>
          <Link href="/test" className={cn(buttonVariants({ variant: "outline" }), "gap-2")}>
            Exam Prep
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>

      {/* Language selector pills */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {LANGUAGE_TRACKS.map((lang) => {
          const isSelected = lang.code === activeLang
          const langMastered = lang.flashcards.filter(
            (c) => cardRatings[c.id] === "good" || cardRatings[c.id] === "easy"
          ).length
          return (
            <button
              key={lang.code}
              type="button"
              onClick={() => selectLanguage(lang.code)}
              className={cn(
                "flex flex-col items-start gap-2 rounded-2xl border p-4 text-left transition-all",
                isSelected
                  ? "border-primary bg-primary/5 ring-1 ring-primary/30"
                  : "border-border bg-card hover:border-primary/40"
              )}
            >
              <div className="flex w-full items-center justify-between">
                <span className="text-2xl" aria-hidden="true">{lang.flag}</span>
                <Badge variant={isSelected ? "default" : "secondary"} className="text-[11px]">
                  {lang.target2027}
                </Badge>
              </div>
              <div>
                <div className="font-semibold leading-tight">{lang.name}</div>
                <div className="text-xs text-muted-foreground">{lang.nativeName}</div>
              </div>
              <div className="w-full pt-1 text-[11px] text-muted-foreground">
                {langMastered}/{lang.flashcards.length} cards reviewed
              </div>
            </button>
          )
        })}
      </div>

      {/* Main 2-column workspace */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left 2 cols: Flashcards + Grammar + Roleplays */}
        <div className="space-y-6 lg:col-span-2">
          {/* Active track overview + Interactive Flashcard */}
          <Card>
            <CardHeader className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle className="flex items-center gap-2 text-xl">
                  <span>{track.flag}</span>
                  <span>{track.name} Flashcards &amp; Spaced Repetition</span>
                </CardTitle>
                <CardDescription>
                  Target: <strong>{track.target2027}</strong> · Baseline: {track.currentBaseline} · {track.strategicImportance}
                </CardDescription>
              </div>
              <div className="min-w-32 space-y-1 text-right">
                <div className="text-xs font-medium text-muted-foreground">
                  Deck Mastery: {masteryPct}%
                </div>
                <Progress value={masteryPct} className="h-2" />
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div
                onClick={() => setFlipped((f) => !f)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault()
                    setFlipped((f) => !f)
                  }
                }}
                className="group relative flex min-h-56 cursor-pointer flex-col justify-between rounded-2xl border border-border/80 bg-muted/30 p-6 transition-colors hover:bg-muted/50"
              >
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="outline">{currentCard.category}</Badge>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">
                      Card {(cardIndex % track.flashcards.length) + 1} of {track.flashcards.length}
                    </span>
                    <Button
                      type="button"
                      size="icon"
                      variant="ghost"
                      className="size-8"
                      onClick={(e) => {
                        e.stopPropagation()
                        speakText(currentCard.term, track.speechLang)
                      }}
                      title="Listen to pronunciation"
                    >
                      <Volume2 className="size-4" />
                    </Button>
                  </div>
                </div>

                <div className="my-4 space-y-2 text-center" dir={track.rtl ? "rtl" : "auto"}>
                  <p className="text-3xl font-semibold tracking-tight">{currentCard.term}</p>
                  {currentCard.transliteration && (
                    <p className="text-sm text-muted-foreground" dir="ltr">
                      {currentCard.transliteration}
                    </p>
                  )}
                  {flipped ? (
                    <div className="mt-4 space-y-2 border-t border-border/60 pt-4 text-left" dir="ltr">
                      <p className="text-base font-medium text-foreground">
                        {currentCard.translation}
                      </p>
                      <p className="text-sm text-muted-foreground" dir={track.rtl ? "rtl" : "auto"}>
                        {currentCard.context}
                      </p>
                    </div>
                  ) : (
                    <p className="pt-2 text-xs text-muted-foreground" dir="ltr">
                      Click card or press Space to reveal meaning &amp; academic example
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
                  <RotateCw className="size-3.5" />
                  <span>{flipped ? "Rate recall below to schedule next review" : "Tap to flip"}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-2">
                  <Button type="button" variant="outline" size="sm" onClick={() => rateCard("again")}>
                    Again (1m)
                  </Button>
                  <Button type="button" variant="secondary" size="sm" onClick={() => rateCard("good")}>
                    Good (1d)
                  </Button>
                  <Button type="button" variant="default" size="sm" onClick={() => rateCard("easy")}>
                    Easy (4d)
                  </Button>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setFlipped(false)
                    setCardIndex((prev) => (prev + 1) % track.flashcards.length)
                  }}
                >
                  Next card →
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Grammar & Structure */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <BookOpen className="size-5 text-primary" />
                Core Grammar &amp; Academic Patterns
              </CardTitle>
              <CardDescription>
                High-leverage structures for {track.name} ({track.target2027})
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              {track.grammar.map((g) => (
                <div key={g.id} className="space-y-2 rounded-xl border border-border/70 bg-muted/20 p-4">
                  <h3 className="font-semibold leading-snug">{g.title}</h3>
                  <p className="text-sm text-muted-foreground">{g.explanation}</p>
                  <div className="rounded-lg bg-background p-3 text-sm">
                    <p className="font-medium" dir={track.rtl ? "rtl" : "auto"}>
                      {g.example}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">{g.translation}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Voxa Speak Roleplay Prompts */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Sparkles className="size-5 text-primary" />
                Voxa Speak · {track.name} Roleplay Scenarios
              </CardTitle>
              <CardDescription>
                Listen to the opening prompt and launch Voxa Speak to record and review your spoken response.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {track.roleplays.map((rp) => (
                <div
                  key={rp.id}
                  className="flex flex-col gap-3 rounded-xl border border-border/70 p-4 sm:flex-row sm:items-start sm:justify-between"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold">{rp.title}</span>
                      <Badge variant="secondary">{rp.partnerRole}</Badge>
                    </div>
                    <p className="text-base font-medium" dir={track.rtl ? "rtl" : "auto"}>
                      “{rp.openingLine}”
                    </p>
                    <p className="text-xs text-muted-foreground">{rp.openingTranslation}</p>
                    <p className="text-xs text-primary">{rp.coachingFocus}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => speakText(rp.openingLine, track.speechLang)}
                    >
                      <Volume2 className="mr-1.5 size-3.5" />
                      Hear Prompt
                    </Button>
                    <Link
                      href="/practice"
                      className={cn(buttonVariants({ size: "sm" }), "gap-1.5")}
                    >
                      <Mic className="size-3.5" />
                      Rehearse
                    </Link>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Right column: 90-Minute Daily 2027 Schedule + Future Roadmap */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <CalendarClock className="size-5 text-primary" />
                Daily 90-Min Plan
              </CardTitle>
              <CardDescription>
                ~547 hours/year if maintained daily. Check off today’s blocks.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">Today’s Progress</span>
                  <span className="text-muted-foreground">
                    {completedMinutes} / {totalDailyMinutes} min
                  </span>
                </div>
                <Progress
                  value={Math.round((completedMinutes / totalDailyMinutes) * 100)}
                  className="h-2"
                />
              </div>

              <div className="space-y-2.5">
                {DAILY_SCHEDULE_2027.map((slot) => {
                  const done = Boolean(completedSlots[slot.id])
                  return (
                    <button
                      key={slot.id}
                      type="button"
                      onClick={() => toggleDailySlot(slot.id)}
                      className={cn(
                        "flex w-full items-start gap-3 rounded-xl border p-3 text-left transition-colors",
                        done
                          ? "border-primary/40 bg-primary/5"
                          : "border-border/70 hover:bg-muted/40"
                      )}
                    >
                      {done ? (
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                      ) : (
                        <Circle className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                      )}
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className={cn("text-sm font-medium", done && "line-through opacity-75")}>
                            {slot.language}
                          </span>
                          <Badge variant="outline" className="text-[10px]">
                            {slot.minutes}m
                          </Badge>
                        </div>
                        <div className="text-xs text-muted-foreground">{slot.time}</div>
                        <div className="text-xs text-muted-foreground/90">{slot.focus}</div>
                      </div>
                    </button>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Future Expansion Tracks</CardTitle>
              <CardDescription>Planned after French B2 &amp; German B1 milestones</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {FUTURE_LANGUAGES.map((lang) => (
                <div
                  key={lang.name}
                  className="flex items-start justify-between gap-3 rounded-xl border border-dashed border-border p-3"
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2 font-medium">
                      <span>{lang.flag}</span>
                      <span>{lang.name}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{lang.focus}</p>
                  </div>
                  <Badge variant="secondary">{lang.exam}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
