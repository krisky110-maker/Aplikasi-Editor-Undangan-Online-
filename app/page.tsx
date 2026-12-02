"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Eye, FilePlus2, Pencil, RotateCcw, Share2, Trash2 } from "lucide-react";
import { Draft, Invitation } from "@/lib/types";
import { createDefaultInvitation } from "@/lib/defaults";
import { deleteDraft, loadDrafts, newId, saveDraft } from "@/lib/storage";
import Editor from "@/components/Editor";
import InvitationView from "@/components/InvitationView";
import ShareModal from "@/components/ShareModal";

export default function HomePage() {
  const [inv, setInv] = useState<Invitation>(createDefaultInvitation);
  const [draftId, setDraftId] = useState<string>("");
  const [drafts, setDrafts] = useState<Draft[]>([]);
  const [ready, setReady] = useState(false);
  const [tab, setTab] = useState<"edit" | "preview">("edit");
  const [shareOpen, setShareOpen] = useState(false);
  const [previewKey, setPreviewKey] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const list = loadDrafts();
    setDrafts(list);
    if (list.length > 0) {
      setInv(list[0].data);
      setDraftId(list[0].id);
    } else {
      setDraftId(newId());
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready || !draftId) return;
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setDrafts(saveDraft(draftId, inv));
    }, 600);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [inv, draftId, ready]);

  const update = useCallback((updater: (prev: Invitation) => Invitation) => {
    setInv((prev) => updater(prev));
  }, []);

  function newDraft() {
    setDraftId(newId());
    setInv(createDefaultInvitation());
  }

  function selectDraft(id: string) {
    const d = drafts.find((x) => x.id === id);
    if (d) {
      setDraftId(d.id);
      setInv(d.data);
    }
  }

  function removeDraft() {
    if (!confirm("Hapus draf ini?")) return;
    const list = deleteDraft(draftId);
    setDrafts(list);
    if (list.length > 0) {
      setDraftId(list[0].id);
      setInv(list[0].data);
    } else {
      setDraftId(newId());
      setInv(createDefaultInvitation());
    }
  }

  const preview = (
    <div className="mx-auto w-full max-w-[430px]">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-xs font-semibold text-gray-500">Preview Real-Time</span>
        <button
          type="button"
          onClick={() => setPreviewKey((k) => k + 1)}
          className="flex items-center gap-1 text-xs text-gray-600"
        >
          <RotateCcw size={12} /> Ulang dari Cover
        </button>
      </div>
      <div className="h-[640px] overflow-y-auto rounded-[2rem] border-8 border-gray-900 bg-white shadow-xl">
        <InvitationView key={previewKey} inv={inv} guest="Nama Tamu" embedded />
      </div>
    </div>
  );

  return (
    <main className="min-h-screen">
      <header className="sticky top-0 z-30 border-b bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-2 px-4 py-3">
          <h1 className="mr-auto text-base font-bold text-gray-900">💍 Undangan Online</h1>
          <select
            value={draftId}
            onChange={(e) => selectDraft(e.target.value)}
            className="input max-w-[11rem] py-1.5"
            aria-label="Pilih draf"
          >
            {!drafts.some((d) => d.id === draftId) && <option value={draftId}>Draf baru</option>}
            {drafts.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={newDraft}
            className="btn bg-gray-100 text-gray-800"
            aria-label="Draf baru"
          >
            <FilePlus2 size={16} />
          </button>
          <button
            type="button"
            onClick={removeDraft}
            className="btn bg-red-50 text-red-600"
            aria-label="Hapus draf"
          >
            <Trash2 size={16} />
          </button>
          <button
            type="button"
            onClick={() => setShareOpen(true)}
            className="btn bg-emerald-700 text-white"
          >
            <Share2 size={16} /> Bagikan
          </button>
        </div>
        <div className="flex border-t lg:hidden">
          <button
            type="button"
            onClick={() => setTab("edit")}
            className={`flex flex-1 items-center justify-center gap-1 py-2 text-sm font-medium ${
              tab === "edit" ? "border-b-2 border-emerald-700 text-emerald-800" : "text-gray-500"
            }`}
          >
            <Pencil size={14} /> Edit
          </button>
          <button
            type="button"
            onClick={() => setTab("preview")}
            className={`flex flex-1 items-center justify-center gap-1 py-2 text-sm font-medium ${
              tab === "preview" ? "border-b-2 border-emerald-700 text-emerald-800" : "text-gray-500"
            }`}
          >
            <Eye size={14} /> Preview
          </button>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-5 lg:grid-cols-2">
        <div className={`space-y-4 ${tab === "edit" ? "block" : "hidden"} lg:block`}>
          <Editor inv={inv} onChange={update} />
        </div>
        <div
          className={`${tab === "preview" ? "block" : "hidden"} lg:sticky lg:top-24 lg:block lg:self-start`}
        >
          {preview}
        </div>
      </div>

      {shareOpen && <ShareModal inv={inv} onClose={() => setShareOpen(false)} />}
    </main>
  );
}