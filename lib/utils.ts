export async function copyText(text: string): Promise<boolean> {
  if (!text) return false;

  // 1. Coba Clipboard API modern terlebih dahulu
  try {
    if (
      typeof navigator !== "undefined" &&
      navigator.clipboard &&
      window.isSecureContext
    ) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Lanjut ke metode fallback di bawah
  }

  // 2. Fallback textarea di dalam elemen aktif (aman untuk modal & localhost HTTP)
  try {
    const container = (document.activeElement as HTMLElement) || document.body;
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "0";
    textarea.style.left = "0";
    textarea.style.width = "2em";
    textarea.style.height = "2em";
    textarea.style.opacity = "0";

    container.appendChild(textarea);
    textarea.focus();
    textarea.select();
    textarea.setSelectionRange(0, text.length);

    const success = document.execCommand("copy");
    container.removeChild(textarea);
    return success;
  } catch {
    return false;
  }
}

export function formatDateID(dateStr?: string): string {
  if (!dateStr) return "-";
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;

  return parsed.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function mapsLink(
  mapsUrl?: string,
  venue?: string,
  address?: string,
): string {
  const clean = (mapsUrl || "").trim();
  if (clean.startsWith("http://") || clean.startsWith("https://")) {
    return clean;
  }
  const query = [venue, address].filter(Boolean).join(", ");
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query || "Lokasi Acara")}`;
}

export function getPlayableAudioUrl(rawUrl?: string): string {
  if (!rawUrl) return "";
  const url = rawUrl.trim();

  // Deteksi berbagai format link Google Drive
  const match =
    url.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/) ||
    url.match(/drive\.google\.com\/open\?id=([a-zA-Z0-9_-]+)/) ||
    url.match(/drive\.google\.com\/uc\?.*id=([a-zA-Z0-9_-]+)/) ||
    url.match(
      /drive\.usercontent\.google\.com\/download\?.*id=([a-zA-Z0-9_-]+)/,
    );

  if (match && match[1]) {
    return `/api/audio?id=${match[1]}`;
  }

  return url;
}
