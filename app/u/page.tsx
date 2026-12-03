"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { decodeInvitation } from "@/lib/codec";
import { getPlayableAudioUrl } from "@/lib/utils";
import InvitationView from "@/components/InvitationView";

function normalizeInvitationAudio<T extends object>(inv: T): T {
  const updated = { ...inv } as Record<string, unknown>;
  const audioKeys = [
    "musicUrl",
    "audioUrl",
    "songUrl",
    "bgmUrl",
    "backsoundUrl",
    "music",
    "audio",
    "lagu",
    "backsound",
  ];

  let matchedAudioKey = false;

  for (const key of audioKeys) {
    const val = updated[key];
    if (typeof val === "string" && val) {
      updated[key] = getPlayableAudioUrl(val);
      matchedAudioKey = true;
    } else if (val && typeof val === "object" && "url" in val) {
      const nested = val as Record<string, unknown>;
      if (typeof nested.url === "string" && nested.url) {
        updated[key] = { ...nested, url: getPlayableAudioUrl(nested.url) };
        matchedAudioKey = true;
      }
    }
  }

  // Cadangan jika nama properti lagu berbeda, deteksi URL Google Drive non-gambar
  if (!matchedAudioKey) {
    for (const [key, val] of Object.entries(updated)) {
      if (
        typeof val === "string" &&
        val.includes("drive.google.com") &&
        !/photo|foto|image|gambar|cover|gallery|galeri|avatar/i.test(key)
      ) {
        updated[key] = getPlayableAudioUrl(val);
      }
    }
  }

  return updated as T;
}

function GuestContent() {
  const params = useSearchParams();
  const rawInv = decodeInvitation(params.get("d") || params.get("data"));
  const inv = rawInv ? normalizeInvitationAudio(rawInv) : null;
  const guest = params.get("to") || undefined;

  if (!inv) {
    return (
      <div className="flex min-h-screen items-center justify-center p-6 text-center">
        <div>
          <p className="text-lg font-semibold">Undangan tidak ditemukan</p>
          <p className="mt-1 text-sm text-gray-500">
            Link tidak lengkap atau rusak. Mohon minta link baru dari pengirim
            undangan.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: "#d9dde1" }}>
      <div className="mx-auto min-h-screen max-w-[430px] shadow-2xl">
        <InvitationView inv={inv} guest={guest} />
      </div>
    </div>
  );
}

export default function GuestPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center text-sm text-gray-500">
          Memuat undangan…
        </div>
      }
    >
      <GuestContent />
    </Suspense>
  );
}
