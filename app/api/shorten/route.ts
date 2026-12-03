import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const targetUrl = body?.url || body?.longUrl;

    if (!targetUrl || typeof targetUrl !== "string") {
      return NextResponse.json({ error: "URL tidak valid" }, { status: 400 });
    }

    return NextResponse.json({
      shortUrl: targetUrl,
      url: targetUrl,
    });
  } catch {
    return NextResponse.json(
      { error: "Gagal memproses tautan undangan" },
      { status: 500 },
    );
  }
}
