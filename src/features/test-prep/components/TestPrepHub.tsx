"use client"

import * as React from "react"
import Link from "next/link"
import {
  Award,
  CheckCircle2,
  ClipboardCheck,
  Mic,
  RotateCcw,
  XCircle,
  Info,
} from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/cn"
import { EXAM_TRACKS } from "@/data/exam-prep"

export function TestPrepHub() {
  const [activeTrackId, setActiveTrackId] = React.useState(EXAM_TRACKS[0].id)
  const [answers, setAnswers] = React.useState<Record<string, number>>({})
  const [submitted, setSubmitted] = React.useState<Record<string, boolean>>({})

  const track = React.useMemo(
    () => EXAM_TRACKS.find((t) => t.id === activeTrackId) ?? EXAM_TRACKS[0],
    [activeTrackId]
  )

  const isTrackSubmitted = Boolean(submitted[track.id])
  const answeredCount = track.questions.filter((q) => answers[q.id] !== undefined).length
  const correctCount = track.questions.filter((q) => answers[q.id] === q.correctIndex).length
  const scorePct = Math.round((correctCount / track.questions.length) * 100)

  function selectAnswer(questionId: string, optionIndex: number) {
    if (isTrackSubmitted) return
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }))
  }

  function submitTrack() {
    setSubmitted((prev) => ({ ...prev, [track.id]: true }))
  }

  function resetTrack() {
    const nextAnswers = { ...answers }
    for (const q of track.questions) {
      delete nextAnswers[q.id]
    }
    setAnswers(nextAnswers)
    setSubmitted((prev) => ({ ...prev, [track.id]: false }))
  }

  function readinessEstimate(pct: number) {
    if (pct >= 90) return "Exam-Ready Practice Band"
    if (pct >= 65) return "On Track — Keep Drilling"
    return "Foundation Stage — Review Explanations"
  }

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="space-y-2">
          <Badge variant="secondary" className="gap-1.5">
            <ClipboardCheck className="size-3.5" />
            Voxa Test · International Exam Preparation
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight">Exam Readiness &amp; Practice Drills</h1>
          <p className="max-w-2xl text-muted-foreground">
            Independent practice exercises and readiness estimates for DET, IELTS, TOEFL, DELF/DALF, Goethe-Zertifikat, TestDaF, HSK, and Arabic proficiency assessments.
          </p>
        </div>
        <Link href="/practice" className={cn(buttonVariants({ variant: "default" }), "gap-2")}>
          <Mic className="size-4" />
          Timed Speaking Rehearsal
        </Link>
      </div>

      {/* Exam track selector */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {EXAM_TRACKS.map((item) => {
          const active = item.id === activeTrackId
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTrackId(item.id)}
              className={cn(
                "flex flex-col items-start gap-2 rounded-2xl border p-4 text-left transition-all",
                active
                  ? "border-primary bg-primary/5 ring-1 ring-primary/30"
                  : "border-border bg-card hover:border-primary/40"
              )}
            >
              <div className="flex w-full items-center justify-between">
                <span className="text-2xl" aria-hidden="true">{item.flag}</span>
                <Badge variant={active ? "default" : "secondary"} className="text-[11px]">
                  {item.featuredExam}
                </Badge>
              </div>
              <div className="font-semibold">{item.language}</div>
              <div className="text-xs text-muted-foreground">
                Target: {item.targetScore}
              </div>
            </button>
          )
        })}
      </div>

      {/* Active Drill Card */}
      <Card>
        <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <CardTitle className="text-xl">
                {track.flag} {track.language} — {track.featuredExam}
              </CardTitle>
              {track.exams.map((exam) => (
                <Badge key={exam} variant="outline" className="text-xs">
                  {exam}
                </Badge>
              ))}
            </div>
            <CardDescription>{track.description}</CardDescription>
          </div>
          <div className="min-w-40 space-y-1 text-right">
            <div className="text-xs text-muted-foreground">
              Answered: {answeredCount}/{track.questions.length}
            </div>
            <Progress
              value={Math.round((answeredCount / track.questions.length) * 100)}
              className="h-2"
            />
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {isTrackSubmitted && (
            <div className="flex flex-col gap-3 rounded-2xl border border-primary/30 bg-primary/5 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <Award className="size-8 text-primary" />
                <div>
                  <div className="text-lg font-semibold">
                    Practice Score: {correctCount}/{track.questions.length} ({scorePct}%)
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Estimate: {readinessEstimate(scorePct)} · Target: {track.targetScore}
                  </div>
                </div>
              </div>
              <Button type="button" variant="outline" size="sm" onClick={resetTrack} className="gap-1.5">
                <RotateCcw className="size-3.5" />
                Retry Drill
              </Button>
            </div>
          )}

          <div className="space-y-5">
            {track.questions.map((q, idx) => {
              const selected = answers[q.id]
              const isCorrect = selected === q.correctIndex
              return (
                <div key={q.id} className="space-y-3 rounded-2xl border border-border/70 p-5">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="secondary">{q.skill}</Badge>
                    <span className="text-xs text-muted-foreground">Question {idx + 1}</span>
                  </div>
                  <p className="text-base font-medium leading-relaxed">{q.prompt}</p>
                  <div className="grid gap-2">
                    {q.options.map((opt, optIdx) => {
                      const chosen = selected === optIdx
                      const showRight = isTrackSubmitted && optIdx === q.correctIndex
                      const showWrong = isTrackSubmitted && chosen && !isCorrect
                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() => selectAnswer(q.id, optIdx)}
                          className={cn(
                            "flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors",
                            showRight && "border-emerald-500 bg-emerald-500/10 text-foreground",
                            showWrong && "border-destructive bg-destructive/10 text-foreground",
                            !isTrackSubmitted && chosen && "border-primary bg-primary/10 font-medium",
                            !isTrackSubmitted && !chosen && "border-border hover:bg-muted/50"
                          )}
                        >
                          <span>{opt}</span>
                          {showRight && <CheckCircle2 className="size-4 shrink-0 text-emerald-600" />}
                          {showWrong && <XCircle className="size-4 shrink-0 text-destructive" />}
                        </button>
                      )
                    })}
                  </div>
                  {isTrackSubmitted && (
                    <p className="rounded-lg bg-muted/50 p-3 text-xs text-muted-foreground">
                      <strong>Explanation:</strong> {q.explanation}
                    </p>
                  )}
                </div>
              )
            })}
          </div>

          {!isTrackSubmitted && (
            <div className="flex items-center justify-between gap-4 pt-2">
              <p className="text-xs text-muted-foreground">
                Select an answer for each question to check your estimated readiness.
              </p>
              <Button
                type="button"
                disabled={answeredCount < track.questions.length}
                onClick={submitTrack}
              >
                Grade Practice Drill
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Independent prep notice */}
      <div className="flex items-start gap-3 rounded-2xl border border-border/70 bg-muted/30 p-4 text-xs text-muted-foreground">
        <Info className="mt-0.5 size-4 shrink-0" />
        <p>
          Voxa Test provides independent preparation exercises and practice estimates (including Japanese JLPT and Korean TOPIK tracks planned for future releases). Official scoring and certification remain exclusively with the respective examination bodies.
        </p>
      </div>
    </div>
  )
}
