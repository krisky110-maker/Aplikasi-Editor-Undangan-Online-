import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";

async function shortenWithTinyUrl(longUrl: string): Promise<string | null> {
  try {
    const res = await fetch(
      `https://tinyurl.com/api-create.php?url=${encodeURIComponent(longUrl)}`,
      { cache: "no-store" },
    );
    if (!res.ok) return null;
    const text = (await res.text()).trim();
    if (text.startsWith("http")) return text;
    return null;
  } catch {
    return null;
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const targetUrl = body?.url || body?.longUrl;

    if (!targetUrl || typeof targetUrl !== "string") {
      return NextResponse.json({ error: "URL tidak valid" }, { status: 400 });
    }

    const parsed = new URL(targetUrl);
    const dataParam = parsed.searchParams.get("d");
    const guestName = parsed.searchParams.get("to");

    const redisUrl =
      process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
    const redisToken =
      process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;

    if (redisUrl && redisToken && dataParam) {
      const code = crypto
        .createHash("sha256")
        .update(dataParam)
        .digest("hex")
        .slice(0, 7);

      const saveRes = await fetch(redisUrl, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${redisToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(["SET", `inv:${code}`, dataParam]),
        cache: "no-store",
      });

      if (saveRes.ok) {
        const origin = req.nextUrl.origin || parsed.origin;
        const shortLink = new URL(`/s/${code}`, origin);
        if (guestName) {
          shortLink.searchParams.set("to", guestName);
        }
        const finalUrl = shortLink.toString();
        return NextResponse.json({ shortUrl: finalUrl, url: finalUrl });
      }
    }

    const tinyUrl = await shortenWithTinyUrl(targetUrl);
    if (tinyUrl) {
      return NextResponse.json({ shortUrl: tinyUrl, url: tinyUrl });
    }

    return NextResponse.json({ shortUrl: targetUrl, url: targetUrl });
  } catch {
    return NextResponse.json(
      { error: "Gagal memproses tautan undangan" },
      { status: 500 },
    );
  }
}
