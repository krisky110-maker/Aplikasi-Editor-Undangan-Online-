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
    "User-Agent":
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124.0.0.0 Safari/537.36",
  };
  if (rangeHeader) {
    fetchHeaders["Range"] = rangeHeader;
  }

  try {
    let driveRes = await fetch(
      `https://drive.google.com/uc?export=download&id=${fileId}`,
      { headers: fetchHeaders, redirect: "follow", cache: "no-store" },
    );

    const contentType = driveRes.headers.get("content-type") || "";
    if (contentType.includes("text/html")) {
      const html = await driveRes.text();
      const uuidMatch =
        html.match(/name="uuid"\s+value="([^"]+)"/i) ||
        html.match(/uuid=([a-zA-Z0-9_-]+)/i);
      const confirmMatch = html.match(/name="confirm"\s+value="([^"]+)"/i);

      const downloadUrl = new URL(
        "https://drive.usercontent.google.com/download",
      );
      downloadUrl.searchParams.set("id", fileId);
      downloadUrl.searchParams.set("export", "download");
      downloadUrl.searchParams.set(
        "confirm",
        confirmMatch ? confirmMatch[1] : "t",
      );
      if (uuidMatch && uuidMatch[1]) {
        downloadUrl.searchParams.set("uuid", uuidMatch[1]);
      }

      driveRes = await fetch(downloadUrl.toString(), {
        headers: fetchHeaders,
        redirect: "follow",
        cache: "no-store",
      });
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
