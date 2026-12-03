import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const targetUrl = body?.url || body?.longUrl;

    if (!targetUrl || typeof targetUrl !== "string") {
      return NextResponse.json({ error: "URL tidak valid" }, { status: 400 });
    }

    const redisUrl =
      process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
    const redisToken =
      process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;

    if (!redisUrl || !redisToken) {
      return NextResponse.json({ shortUrl: targetUrl, url: targetUrl });
    }

    const parsed = new URL(targetUrl);
    const dataParam = parsed.searchParams.get("d");
    const guestName = parsed.searchParams.get("to");

    if (!dataParam) {
      return NextResponse.json({ shortUrl: targetUrl, url: targetUrl });
    }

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

    if (!saveRes.ok) {
      return NextResponse.json({ shortUrl: targetUrl, url: targetUrl });
    }

    const shortLink = new URL(`/s/${code}`, parsed.origin);
    if (guestName) {
      shortLink.searchParams.set("to", guestName);
    }

    const finalUrl = shortLink.toString();
    return NextResponse.json({ shortUrl: finalUrl, url: finalUrl });
  } catch {
    return NextResponse.json(
      { error: "Gagal memproses tautan undangan" },
      { status: 500 },
    );
  }
}
