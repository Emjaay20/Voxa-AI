"use client"

import * as React from "react"
import Link from "next/link"
import {
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  Languages,
  Mic,
  Sparkles,
  AlertCircle,
  BookOpen,
} from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/cn"
import {
  DEFAULT_SCHOLAR_PROFILE,
  SCHOLARSHIPS,
  evaluateEligibility,
  type LanguageLevel,
  type ScholarProfile,
} from "@/data/scholarships"

const STORAGE_KEY_PROFILE = "voxa_scholar_profile_v1"

const CEFR_OPTIONS: LanguageLevel[] = ["None", "A1", "A2", "B1", "B2", "C1"]
const HSK_OPTIONS: LanguageLevel[] = ["None", "HSK 1", "HSK 2", "HSK 3", "HSK 5"]

export function ScholarHub() {
  const [profile, setProfile] = React.useState<ScholarProfile>(DEFAULT_SCHOLAR_PROFILE)

  React.useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_PROFILE)
      if (saved) setProfile({ ...DEFAULT_SCHOLAR_PROFILE, ...JSON.parse(saved) })
    } catch {
      // Ignore storage errors
    }
  }, [])

  function updateField<K extends keyof ScholarProfile>(key: K, value: ScholarProfile[K]) {
    setProfile((prev) => {
      const next = { ...prev, [key]: value }
      try {
        localStorage.setItem(STORAGE_KEY_PROFILE, JSON.stringify(next))
      } catch {
        // Ignore storage errors
      }
      return next
    })
  }

  const evaluated = React.useMemo(
    () =>
      SCHOLARSHIPS.map((s) => ({
        scholarship: s,
        result: evaluateEligibility(profile, s),
      })),
    [profile]
  )

  const eligibleCount = evaluated.filter((e) => e.result.status === "eligible").length

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="space-y-2">
          <Badge variant="secondary" className="gap-1.5">
            <GraduationCap className="size-3.5" />
            Voxa Scholar · Scholarship Discovery &amp; Eligibility Matching
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight">Global Funded PhD &amp; Fellowship Matcher</h1>
          <p className="max-w-2xl text-muted-foreground">
            Compare your academic profile and language certifications against published scholarship requirements, spot high-impact language upgrades, and rehearse interviews.
          </p>
        </div>
        <Link href="/practice" className={cn(buttonVariants({ variant: "default" }), "gap-2")}>
          <Mic className="size-4" />
          Mock Scholarship Interview
        </Link>
      </div>

      {/* Main layout: Profile editor + Matched scholarships */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Academic & Language Profile */}
        <Card className="h-fit lg:sticky lg:top-20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Sparkles className="size-5 text-primary" />
              Your Academic Profile
            </CardTitle>
            <CardDescription>
              Saved locally in your browser. Eligibility updates instantly.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Highest Qualification</label>
              <Input
                value={profile.highestDegree}
                onChange={(e) => updateField("highestDegree", e.target.value)}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">CGPA</label>
                <Input
                  type="number"
                  step="0.01"
                  min="0"
                  max="5"
                  value={profile.cgpa}
                  onChange={(e) => updateField("cgpa", Number(e.target.value) || 0)}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">Scale</label>
                <Input
                  type="number"
                  step="0.1"
                  min="1"
                  max="10"
                  value={profile.cgpaScale}
                  onChange={(e) => updateField("cgpaScale", Number(e.target.value) || 5)}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">
                Duolingo English Test (DET) Score (0–160)
              </label>
              <Input
                type="number"
                min="10"
                max="160"
                value={profile.detScore}
                onChange={(e) => updateField("detScore", Number(e.target.value) || 0)}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">French</label>
                <select
                  className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm"
                  value={profile.frenchLevel}
                  onChange={(e) => updateField("frenchLevel", e.target.value as LanguageLevel)}
                >
                  {CEFR_OPTIONS.map((lvl) => (
                    <option key={lvl} value={lvl}>{lvl}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">German</label>
                <select
                  className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm"
                  value={profile.germanLevel}
                  onChange={(e) => updateField("germanLevel", e.target.value as LanguageLevel)}
                >
                  {CEFR_OPTIONS.map((lvl) => (
                    <option key={lvl} value={lvl}>{lvl}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">Mandarin</label>
                <select
                  className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm"
                  value={profile.mandarinLevel}
                  onChange={(e) => updateField("mandarinLevel", e.target.value as LanguageLevel)}
                >
                  {HSK_OPTIONS.map((lvl) => (
                    <option key={lvl} value={lvl}>{lvl}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">Arabic</label>
                <select
                  className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm"
                  value={profile.arabicLevel}
                  onChange={(e) => updateField("arabicLevel", e.target.value as LanguageLevel)}
                >
                  {CEFR_OPTIONS.map((lvl) => (
                    <option key={lvl} value={lvl}>{lvl}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Research Interests</label>
              <Input
                value={profile.researchInterests}
                onChange={(e) => updateField("researchInterests", e.target.value)}
              />
            </div>

            <div className="rounded-xl bg-primary/5 p-3 text-xs">
              <span className="font-semibold text-primary">
                {eligibleCount} of {SCHOLARSHIPS.length} programmes
              </span>{" "}
              match your current academic &amp; English baseline.
            </div>
          </CardContent>
        </Card>

        {/* Matched Scholarship Cards */}
        <div className="space-y-4 lg:col-span-2">
          {evaluated.map(({ scholarship, result }) => (
            <Card key={scholarship.id} className="overflow-hidden">
              <CardHeader className="space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="space-y-1">
                    <CardTitle className="flex items-center gap-2 text-xl">
                      <span>{scholarship.flag}</span>
                      <span>{scholarship.name}</span>
                    </CardTitle>
                    <CardDescription>
                      {scholarship.country} · {scholarship.hostInstitutions.join(" · ")}
                    </CardDescription>
                  </div>
                  <Badge
                    variant={result.status === "eligible" ? "default" : "secondary"}
                    className="shrink-0"
                  >
                    {result.label}
                  </Badge>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline" className="gap-1 text-xs">
                    {result.cgpaMet ? (
                      <CheckCircle2 className="size-3 text-emerald-600" />
                    ) : (
                      <AlertCircle className="size-3 text-amber-600" />
                    )}
                    CGPA ≥ {scholarship.minCgpaNormalized.toFixed(2)}/5.0
                  </Badge>
                  <Badge variant="outline" className="gap-1 text-xs">
                    {result.englishMet ? (
                      <CheckCircle2 className="size-3 text-emerald-600" />
                    ) : (
                      <AlertCircle className="size-3 text-amber-600" />
                    )}
                    DET ≥ {scholarship.minDetScore}
                    {result.englishMet && ` (+${profile.detScore - scholarship.minDetScore} above min)`}
                  </Badge>
                  <Badge variant="outline" className="gap-1 text-xs">
                    <Languages className="size-3" />
                    {scholarship.recommendedLocalLanguage}: {scholarship.recommendedLocalLevel}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-sm text-foreground">{scholarship.fundingSummary}</p>
                <p className="text-xs text-muted-foreground">{scholarship.languageNote}</p>

                {result.localLanguageAction && (
                  <div className="flex flex-col gap-2 rounded-xl border border-primary/25 bg-primary/5 p-3 sm:flex-row sm:items-center sm:justify-between">
                    <span className="text-xs font-medium text-foreground">
                      Recommended upgrade: {result.localLanguageAction}
                    </span>
                    <Link
                      href={`/learn?lang=${result.learnLanguageCode}`}
                      className={cn(buttonVariants({ size: "sm", variant: "outline" }), "shrink-0 gap-1.5")}
                    >
                      <BookOpen className="size-3.5" />
                      Study in Voxa Learn
                    </Link>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-3 text-xs text-muted-foreground">
                  <div className="space-y-0.5">
                    <div>
                      <strong>Window:</strong> {scholarship.typicalWindow}
                    </div>
                    <div>
                      <strong>Source last verified:</strong> {scholarship.lastVerified}
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      href="/practice"
                      className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "gap-1.5")}
                    >
                      <Mic className="size-3.5" />
                      Rehearse Interview
                    </Link>
                    <a
                      href={scholarship.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(buttonVariants({ variant: "outline", size: "sm" }), "gap-1.5")}
                    >
                      Official Source
                      <ExternalLink className="size-3.5" />
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
