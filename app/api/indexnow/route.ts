import { NextResponse } from "next/server"

export async function POST(request: Request) {
  const key = process.env.INDEXNOW_KEY
  if (!key) {
    return NextResponse.json(
      { ok: false, message: "INDEXNOW_KEY env variable is not configured yet." },
      { status: 400 },
    )
  }

  try {
    const body = (await request.json()) as { urls?: string[] }
    const urlList = Array.isArray(body.urls) && body.urls.length > 0 ? body.urls : ["https://santoge.com/services"]

    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host: "santoge.com",
        key,
        keyLocation: `https://santoge.com/${key}.txt`,
        urlList,
      }),
    })

    return NextResponse.json({ ok: res.ok, status: res.status, submitted: urlList.length })
  } catch {
    return NextResponse.json({ ok: false, message: "IndexNow request failed." }, { status: 500 })
  }
}
