import { PracticeSessionShell } from "@/features/practice"
import { createClient } from "@/utils/supabase/server"
import { cookies } from "next/headers"

export default async function PracticePage() {
  const cookieStore = await cookies()
  const supabase = createClient(cookieStore)
  const { data: { user } } = await supabase.auth.getUser()
  
  // Fetch active scenarios
  const { data: scenarios } = await supabase
    .from('scenarios')
    .select('*')
    .order('created_at', { ascending: true })

  const finalScenarios = [{
    id: "rehearse", slug: "rehearse", title: "Scholarship interview rehearsal",
    description: "Record and compare two answers in English, French, German, Mandarin or Arabic. Private playback only.",
    icon: "graduation-cap", status: "active"
  }, ...(scenarios ?? [])];

  return <PracticeSessionShell scenarios={finalScenarios} isAuthenticated={Boolean(user)} />
}
