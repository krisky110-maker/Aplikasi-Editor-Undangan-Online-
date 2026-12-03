import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const fileId = req.nextUrl.searchParams.get("id");

  if (!fileId || !/^[a-zA-Z0-9_-]+$/.test(fileId)) {
    return NextResponse.json(
      { error: "ID file Google Drive tidak valid" },
      { status: 400 },
    );
  }

  const rangeHeader = req.headers.get("range");
  const fetchHeaders: Record<string, string> = {
    "User-Agent": "Mozilla/5.0",
  };
  if (rangeHeader) {
    fetchHeaders["Range"] = rangeHeader;
  }

  try {
    // Ambil stream langsung dari Google Drive
    let driveRes = await fetch(
      `https://drive.google.com/uc?export=download&id=${fileId}`,
      { headers: fetchHeaders, redirect: "follow", cache: "no-store" },
    );

    // Cadangan jika Google Drive mengembalikan halaman konfirmasi (HTML)
    const contentType = driveRes.headers.get("content-type") || "";
    if (contentType.includes("text/html")) {
      driveRes = await fetch(
        `https://drive.usercontent.google.com/download?id=${fileId}&export=download&confirm=t`,
        { headers: fetchHeaders, redirect: "follow", cache: "no-store" },
      );
    }

    const finalType = driveRes.headers.get("content-type") || "";
    if (!driveRes.ok || finalType.includes("text/html") || !driveRes.body) {
      return NextResponse.json(
        {
          error:
            "File tidak bisa diakses. Pastikan akses Google Drive sudah publik.",
        },
        { status: 403 },
      );
    }

    const responseHeaders = new Headers();
    responseHeaders.set(
      "Content-Type",
      finalType.startsWith("audio/") ? finalType : "audio/mpeg",
    );
    responseHeaders.set("Accept-Ranges", "bytes");
    responseHeaders.set("Cache-Control", "public, max-age=86400");

    const contentLength = driveRes.headers.get("content-length");
    if (contentLength) responseHeaders.set("Content-Length", contentLength);

    const contentRange = driveRes.headers.get("content-range");
    if (contentRange) responseHeaders.set("Content-Range", contentRange);

    return new Response(driveRes.body, {
      status: driveRes.status === 206 ? 206 : 200,
      headers: responseHeaders,
    });
  } catch {
    return NextResponse.json(
      { error: "Gagal memuat audio dari Google Drive" },
      { status: 500 },
    );
  }
}
