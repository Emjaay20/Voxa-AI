export function GET() {
  return Response.json(
    { status: "ok", service: "voxa" },
    { headers: { "Cache-Control": "no-store" } }
  )
}
