"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { decodeInvitation } from "@/lib/codec";
import InvitationView from "@/components/InvitationView";

function GuestContent() {
  const params = useSearchParams();
  const inv = decodeInvitation(params.get("d") || params.get("data"));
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
