import { NextRequest, NextResponse } from "next/server";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ code: string }> },
) {
  const { code } = await context.params;
  const guestName = req.nextUrl.searchParams.get("to");

  const redisUrl =
    process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const redisToken =
    process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;

  if (!redisUrl || !redisToken || !code) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  try {
    const getRes = await fetch(redisUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${redisToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(["GET", `inv:${code}`]),
      cache: "no-store",
    });

    const json = await getRes.json();
    const dataParam = json?.result;

    if (!dataParam || typeof dataParam !== "string") {
      return NextResponse.redirect(new URL("/", req.url));
    }

    const target = new URL("/u", req.url);
    target.searchParams.set("d", dataParam);
    if (guestName) {
      target.searchParams.set("to", guestName);
    }

    return NextResponse.redirect(target, 307);
  } catch {
    return NextResponse.redirect(new URL("/", req.url));
  }
}
