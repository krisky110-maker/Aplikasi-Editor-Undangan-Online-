import LZString from "lz-string";
import { Invitation } from "./types";
import { createDefaultInvitation } from "./defaults";

const MUSIC_PRESETS: Record<string, string> = {
  "1": "https://cdn.pixabay.com/download/audio/2022/02/22/audio_d1718ab41b.mp3",
  "2": "https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3",
  "3": "https://cdn.pixabay.com/download/audio/2023/03/28/audio_5f83e63720.mp3",
};

function isDataUrl(val?: string): boolean {
  return typeof val === "string" && val.trim().startsWith("data:");
}

function compactMediaUrl(url?: string): string {
  if (!url) return "";
  const clean = url.trim();

  // Cegah data URL (base64 hasil import file) masuk ke query URL agar tidak memicu HTTP 431
  if (isDataUrl(clean)) {
    return "";
  }

  const driveMatch = clean.match(
    /drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?.*id=|thumbnail\?.*id=)([a-zA-Z0-9_-]+)/,
  );
  if (driveMatch && driveMatch[1]) {
    return `gd:${driveMatch[1]}`;
  }
  for (const [key, presetUrl] of Object.entries(MUSIC_PRESETS)) {
    if (clean === presetUrl) return `m:${key}`;
  }
  return clean;
}

function expandMediaUrl(val?: string): string {
  if (!val) return "";
  if (val.startsWith("gd:")) {
    return `https://drive.google.com/thumbnail?id=${val.slice(3)}&sz=w1200`;
  }
  if (val.startsWith("m:")) {
    return MUSIC_PRESETS[val.slice(2)] || "";
  }
  return val;
}

function expandAudioUrl(val?: string): string {
  if (!val) return "";
  if (val.startsWith("gd:")) {
    return `/api/audio?id=${val.slice(3)}`;
  }
  if (val.startsWith("m:")) {
    return MUSIC_PRESETS[val.slice(2)] || "";
  }
  const driveMatch = val.match(
    /drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?.*id=|thumbnail\?.*id=)([a-zA-Z0-9_-]+)/,
  );
  if (driveMatch && driveMatch[1]) {
    return `/api/audio?id=${driveMatch[1]}`;
  }
  return val;
}

export function resolveImageUrl(url?: string): string {
  if (!url) return "";
  const cleanUrl = url.trim();
  if (cleanUrl.startsWith("gd:")) {
    return `https://drive.google.com/thumbnail?id=${cleanUrl.slice(3)}&sz=w1200`;
  }
  const match = cleanUrl.match(
    /drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?.*id=)([a-zA-Z0-9_-]+)/,
  );
  if (match && match[1]) {
    return `https://drive.google.com/thumbnail?id=${match[1]}&sz=w1200`;
  }
  return cleanUrl;
}

export function encodeInvitation(inv: Invitation): string {
  const def = createDefaultInvitation();
  const mini: Record<string, unknown> = {};

  const put = (key: string, val: string, defVal: string) => {
    if (val !== defVal) mini[key] = val;
  };

  put("t", inv.themeId, def.themeId);
  put("f", inv.fontId, def.fontId);
  put("c", compactMediaUrl(inv.coverPhoto), compactMediaUrl(def.coverPhoto));
  put("q", inv.quote, def.quote);
  put("n", inv.nickname, def.nickname);
  put("bn", inv.brideName, def.brideName);
  put("bp", inv.brideParents, def.brideParents);
  put("gn", inv.groomName, def.groomName);
  put("gp", inv.groomParents, def.groomParents);
  put("ad", inv.akadDate, def.akadDate);
  put("at", inv.akadTime, def.akadTime);
  put("rd", inv.resepsiDate, def.resepsiDate);
  put("rt", inv.resepsiTime, def.resepsiTime);
  put("v", inv.venue, def.venue);
  put("a", inv.address, def.address);
  put("mp", inv.mapsUrl, def.mapsUrl);
  put("mu", compactMediaUrl(inv.music), compactMediaUrl(def.music));

  const compactGallery = inv.gallery
    .filter(Boolean)
    .map(compactMediaUrl)
    .filter(Boolean);
  const defGallery = def.gallery
    .filter(Boolean)
    .map(compactMediaUrl)
    .filter(Boolean);
  if (JSON.stringify(compactGallery) !== JSON.stringify(defGallery)) {
    mini.g = compactGallery;
  }

  const compactGifts = inv.gifts
    .filter((g) => g.number || g.owner)
    .map((g) => [g.bank, g.number, g.owner]);
  const defGifts = def.gifts
    .filter((g) => g.number || g.owner)
    .map((g) => [g.bank, g.number, g.owner]);
  if (JSON.stringify(compactGifts) !== JSON.stringify(defGifts)) {
    mini.gf = compactGifts;
  }

  return LZString.compressToEncodedURIComponent(JSON.stringify(mini));
}

export function decodeInvitation(encoded: string | null): Invitation | null {
  if (!encoded) return null;
  try {
    const raw = LZString.decompressFromEncodedURIComponent(
      encoded.replace(/ /g, "+"),
    );
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const def = createDefaultInvitation();

    if ("nickname" in parsed || "brideName" in parsed) {
      const merged = { ...def, ...(parsed as Partial<Invitation>) };
      if (merged.music) {
        merged.music = expandAudioUrl(merged.music);
      }
      return merged;
    }

    const str = (k: string, fallback: string) =>
      typeof parsed[k] === "string" ? (parsed[k] as string) : fallback;

    const gallery = Array.isArray(parsed.g)
      ? (parsed.g as string[]).map(expandMediaUrl)
      : def.gallery;

    const gifts = Array.isArray(parsed.gf)
      ? (parsed.gf as string[][]).map((item) => ({
          bank: item[0] || "BCA",
          number: item[1] || "",
          owner: item[2] || "",
        }))
      : def.gifts;

    return {
      ...def,
      themeId: str("t", def.themeId),
      fontId: str("f", def.fontId),
      coverPhoto:
        parsed.c !== undefined ? expandMediaUrl(str("c", "")) : def.coverPhoto,
      quote: str("q", def.quote),
      nickname: str("n", def.nickname),
      brideName: str("bn", def.brideName),
      brideParents: str("bp", def.brideParents),
      groomName: str("gn", def.groomName),
      groomParents: str("gp", def.groomParents),
      akadDate: str("ad", def.akadDate),
      akadTime: str("at", def.akadTime),
      resepsiDate: str("rd", def.resepsiDate),
      resepsiTime: str("rt", def.resepsiTime),
      venue: str("v", def.venue),
      address: str("a", def.address),
      mapsUrl: str("mp", def.mapsUrl),
      music:
        parsed.mu !== undefined ? expandAudioUrl(str("mu", "")) : def.music,
      gallery,
      gifts,
    };
  } catch {
    return null;
  }
}

export function buildGuestLink(
  origin: string,
  inv: Invitation,
  guest?: string,
): string {
  const params = new URLSearchParams();
  params.set("d", encodeInvitation(inv));
  if (guest) params.set("to", guest);
  return `${origin}/u?${params.toString()}`;
}
