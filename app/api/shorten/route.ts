import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const longUrl = String(body?.url || "").trim();

    if (!longUrl) {
      return NextResponse.json({ error: "URL tidak valid." }, { status: 400 });
    }

    if (
      longUrl.includes("localhost") ||
      longUrl.includes("127.0.0.1") ||
      /https?:\/\/192\.168\./.test(longUrl)
    ) {
      return NextResponse.json(
        {
          error:
            "Link super pendek (~25 karakter) baru aktif setelah di-upload ke Vercel. Saat ini link sudah dipadatkan otomatis.",
        },
        { status: 400 },
      );
    }

    const res = await fetch(
      `https://tinyurl.com/api-create.php?url=${encodeURIComponent(longUrl)}`,
      { signal: AbortSignal.timeout(8000) },
    );
    const shortUrl = (await res.text()).trim();

    if (!res.ok || !shortUrl.startsWith("http")) {
      return NextResponse.json(
        {
          error:
            "Gagal memperpendek link. Gunakan link utama yang sudah dipadatkan.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ shortUrl });
  } catch {
    return NextResponse.json(
      { error: "Koneksi gagal saat memperpendek link." },
      { status: 500 },
    );
  }
}
