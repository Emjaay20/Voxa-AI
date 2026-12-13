import { useEffect, useState, useRef } from "react"
import { Button } from "@/components/ui/button"

interface Take { url:string; blob:Blob; seconds:number }

export function RecordingView({prompt, local, onFinish, onExit}: {
  prompt:string; local:boolean; onFinish:(text:string,seconds:number)=>void; onExit:()=>void
}) {
  const [takes, save] = useState<Take[]>([])
  const [round, retry] = useState(0)
  const [phase, set] = useState<"waiting"|"live"|"review"|"sending"|"failed">("waiting")
  const [seconds, tick] = useState(0)
  const [error, fail] = useState("")
  const recorder = useRef<MediaRecorder|null>(null)
  const urls = useRef<string[]>([])

  useEffect(()=>{
    const list = urls.current
    return ()=>list.forEach(url=>URL.revokeObjectURL(url))
  },[])

  useEffect(()=>{
    let active = true
    let stream: MediaStream | undefined
    let timer: number | undefined
    function release(){
      window.clearInterval(timer)
      stream?.getTracks().forEach(track=>track.stop())
    }
    async function start(){
      try {
        stream = await navigator.mediaDevices.getUserMedia({audio:true})
        if (!active) return release()
        const mic = new MediaRecorder(stream)
        recorder.current = mic
        const chunks: Blob[] = []
        mic.ondataavailable = e=>{if(e.data.size) chunks.push(e.data)}
        mic.onerror = ()=>{
          mic.onstop = null
          release()
          if(active){fail("Recording stopped unexpectedly. Please try again.");set("failed")}
        }
        mic.onstop = ()=>{
          release()
          if(!active) return
          const blob = new Blob(chunks,{type:mic.mimeType || chunks[0]?.type || "audio/webm"})
          if(!blob.size){fail("No audio captured. Check your microphone.");set("failed");return}
          const url = URL.createObjectURL(blob)
          urls.current.push(url)
          if(urls.current.length>2) URL.revokeObjectURL(urls.current.shift()!)
          save(old=>[...old.slice(-1),{url,blob,seconds:Math.max(1,Math.round((performance.now()-started)/1000))}])
          set("review")
        }
        mic.start()
        const started = performance.now()
        set("live")
        timer = window.setInterval(()=>{
          const elapsed = Math.floor((performance.now()-started)/1000)
          tick(elapsed)
          if(elapsed>=90 && mic.state==="recording") mic.stop()
        },200)
      } catch {
        release()
        if(active){fail("Microphone unavailable. Allow access in a supported browser over HTTPS or localhost.");set("failed")}
      }
    }
    void start()
    return ()=>{
      active=false
      if(recorder.current?.state==="recording") recorder.current.stop()
      release()
    }
  },[round])

  async function submit(){
    const take = takes[takes.length-1]
    set("sending")
    fail("")
    const form = new FormData()
    const ext = take.blob.type.includes("mp4")?"mp4":take.blob.type.includes("ogg")?"ogg":"webm"
    form.append("file",take.blob,"answer."+ext)
    try {
      const response = await fetch("/api/transcribe",{method:"POST",body:form,signal:AbortSignal.timeout(65000)})
      const data = await response.json()
      if(!response.ok || typeof data.text!=="string" || !data.text.trim()) throw new Error()
      onFinish(data.text.trim(),take.seconds)
    } catch {
      fail("Could not transcribe this take. Check your connection, then retry or record again.")
      set("review")
    }
  }

  return <section className="mx-auto max-w-xl space-y-5 rounded-3xl border bg-background p-7 shadow-sm">
    <p dir="auto" className="font-serif text-3xl">{prompt}</p>
    <p role="status">{phase==="waiting"?"Waiting for microphone…":phase==="live"?"Recording · "+seconds+" / 90 seconds":phase==="sending"?"Transcribing…":local?"Listen for a clear answer backed by one example.":"Review your latest take before sharing."}</p>
    {error && <p role="alert">{error}</p>}
    {phase==="live" && <Button onClick={()=>{if(recorder.current?.state==="recording") recorder.current.stop()}}>Finish answer</Button>}
    {(phase==="review" || phase==="failed") && <>
      {takes.map((take,i)=><div key={take.url}>{i===takes.length-1?"Latest":"Previous"} · {take.seconds}s<audio className="w-full" controls src={take.url}/></div>)}
      <div className="flex flex-wrap gap-3">
        {!local && takes.length>0 && <Button onClick={submit}>Send latest for coaching</Button>}
        <Button variant="outline" onClick={()=>{tick(0);fail("");set("waiting");retry(n=>n+1)}}>Record again</Button>
      </div>
    </>}
    {phase!=="sending" && <Button variant="ghost" onClick={onExit}>Exit and discard audio</Button>}
  </section>
}
