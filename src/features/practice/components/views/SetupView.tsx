import { Button } from "@/components/ui/button"
import { Mic } from "lucide-react"
import { useState } from "react"

const prompts: Record<string,string> = {
  "job-interview": "Describe a difficult problem you solved. What did you do and what changed?",
  presentation: "Explain an idea to someone outside your field. Why should they care?",
  "sales-pitch": "Introduce a product, the problem it solves and your next step for the customer.",
  meeting: "Give a project update and ask your team for one decision.",
  podcast: "Which experience changed your mind about your career?",
  teaching: "Teach a beginner a concept using one everyday example.",
  debate: "Should universities require internships? Address one objection.",
  ielts: "Describe a place where you enjoy learning and explain why.",
  viva: "What gap did your research address and how did you evaluate your approach?",
  "difficult-conversation": "Explain a missed deadline to a colleague and agree on a recovery plan."
}

const rehearsal = {
  English: ["What research question would you pursue with this scholarship?", "Describe a setback and how it shaped your research."],
  Français: ["Présentez-vous et décrivez votre domaine de recherche.", "Pourquoi avez-vous choisi cette université ?"],
  Deutsch: ["Stellen Sie sich vor. Was möchten Sie erforschen?", "Warum möchten Sie an dieser Universität studieren?"],
  中文: ["请介绍一下自己和你的研究方向。", "你为什么选择这所大学？"],
  العربية: ["عرّف بنفسك وتحدث عن مجال بحثك.", "لماذا اخترت هذه الجامعة؟"]
}

export function SetupView({slug, title, onStart}: {slug: string, title: string, onStart: (prompt:string, local:boolean)=>void}) {
  const [language, choose] = useState<keyof typeof rehearsal>("English")
  const [index, select] = useState(0)
  const local = slug === "rehearse"
  const prompt = local ? rehearsal[language][index] : prompts[slug] ?? "Discuss your experience with " + title
  return <section className="mx-auto max-w-xl space-y-6 rounded-3xl border bg-background p-7 shadow-sm">
    <h1 className="text-2xl font-semibold">{title}</h1>
    {local && <div className="flex flex-wrap gap-2">{(Object.keys(rehearsal) as (keyof typeof rehearsal)[]).map(name =>
      <Button key={name} aria-pressed={language===name} variant={language===name?"default":"outline"} onClick={()=>choose(name)}>{name}</Button>)}</div>}
    <p dir="auto" className="text-3xl font-serif">{prompt}</p>
    {local && <Button variant="outline" onClick={()=>select(1-index)}>Switch question</Button>}
    <p className="text-muted-foreground">Speak for up to 90 seconds, then listen back. {local ? "Audio stays in this tab. Compare your answers for clarity, structure and specific examples." : "Choose whether to send your recording to AI providers for transcription and English coaching. Signed-in reports include your transcript."}</p>
    <Button onClick={()=>onStart(prompt, local)}><Mic/> Start countdown</Button>
  </section>
}
