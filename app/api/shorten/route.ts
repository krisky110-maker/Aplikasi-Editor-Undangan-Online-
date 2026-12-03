import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const targetUrl = body?.url || body?.longUrl;

    if (!targetUrl || typeof targetUrl !== "string") {
      return NextResponse.json(
        { error: "URL tidak valid" },
        { status: 400 }
      );
    }

    const apiRes = await fetch(
      `https://is.gd/create.php?format=simple&url=${encodeURIComponent(targetUrl)}`,
      { cache: "no-store" }
    );

    if (apiRes.ok) {
      const short = (await apiRes.text()).trim();
      if (short.startsWith("https://")) {
        return NextResponse.json({
          shortUrl: short,
          url: short,
        });
      }
    }

    // Fallback otomatis ke URL Vercel asli jika is.gd gagal
    return NextResponse.json({
      shortUrl: targetUrl,
      url: targetUrl,
    });
  } catch {
    return NextResponse.json(
      { error: "Gagal membuat tautan pendek" },
      { status: 500 }
    );
  }
}