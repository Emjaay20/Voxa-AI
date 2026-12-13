import { NextResponse } from "next/server"
import { transcribeAudio } from "@/lib/ai/orchestrator"

export const maxDuration = 60;

export async function POST(req: Request) {
  try {
    const limit = 8 * 1024 * 1024
    if (Number(req.headers.get("content-length")) > limit + 65536) {
      return NextResponse.json({error:"Upload too large"}, {status:413})
    }
    const formData = await req.formData()
    const file = formData.get("file")
    
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No audio file provided" }, { status: 400 })
    }

    if (file.size === 0) {
      return NextResponse.json({ error: "The audio file is empty" }, { status: 400 })
    }

    if (file.size > limit) return NextResponse.json({error:"Audio exceeds 8 MiB"}, {status:413})
    if (!["audio/webm","audio/ogg","audio/mp4","audio/mpeg","audio/wav"].includes(file.type.split(";")[0])) {
      return NextResponse.json({error:"Unsupported audio type"}, {status:415})
    }
    const text = await transcribeAudio(file)
    return NextResponse.json({ text })
  } catch (error) {
    console.error("Transcription pipeline error:", error)
    return NextResponse.json(
      { error: "Failed to transcribe audio" },
      { status: 500 }
    )
  }
}
