"use client";

import { useRef, useState } from "react";
import {
  Check,
  ImagePlus,
  Loader2,
  Music,
  Plus,
  Sparkles,
  Trash2,
} from "lucide-react";
import { Invitation } from "@/lib/types";
import { FONTS, THEMES, Theme } from "@/lib/themes";

interface Props {
  inv: Invitation;
  onChange: (updater: (prev: Invitation) => Invitation) => void;
}

const PRESET_MUSIC = [
  { label: "Tanpa musik", url: "" },
  {
    label: "Romantic Piano Wedding",
    url: "https://cdn.pixabay.com/download/audio/2022/02/22/audio_d1718ab41b.mp3",
  },
  {
    label: "Soft Acoustic Love",
    url: "https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3",
  },
  {
    label: "Beautiful Strings Instrumental",
    url: "https://cdn.pixabay.com/download/audio/2023/03/28/audio_5f83e63720.mp3",
  },
];

async function compressImageFile(
  file: File,
  maxWidth = 900,
  quality = 0.72,
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Gagal membaca file gambar"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Format gambar tidak valid"));
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Canvas tidak tersedia"));
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);
        const compressedDataUrl = canvas.toDataURL("image/jpeg", quality);
        resolve(compressedDataUrl);
      };
      img.src = String(reader.result || "");
    };
    reader.readAsDataURL(file);
  });
}

function readAudioFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Gagal membaca file audio"));
    reader.onload = () => resolve(String(reader.result || ""));
    reader.readAsDataURL(file);
  });
}

export default function Editor({ inv, onChange }: Props) {
  const [uploadingCover, setUploadingCover] = useState(false);
  const [uploadingGalleryIdx, setUploadingGalleryIdx] = useState<number | null>(
    null,
  );
  const [uploadingMusic, setUploadingMusic] = useState(false);
  const [mediaError, setMediaError] = useState("");

  const coverFileRef = useRef<HTMLInputElement>(null);
  const galleryFileRefs = useRef<Record<number, HTMLInputElement | null>>({});
  const musicFileRef = useRef<HTMLInputElement>(null);

  const isPresetMusic = PRESET_MUSIC.some((m) => m.url === inv.music);

  function setField<K extends keyof Invitation>(key: K, value: Invitation[K]) {
    onChange((prev) => ({ ...prev, [key]: value }));
  }

  function applyTheme(t: Theme) {
    onChange((prev) => ({
      ...prev,
      themeId: t.id,
      fontId: t.defaultFont,
    }));
  }

  async function handleCoverFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMediaError("Pilih file gambar (JPG, PNG, WEBP) untuk foto cover.");
      e.target.value = "";
      return;
    }

    setUploadingCover(true);
    setMediaError("");

    try {
      const dataUrl = await compressImageFile(file, 900, 0.72);
      setField("coverPhoto", dataUrl);
    } catch {
      setMediaError(
        "Gagal memproses foto cover. Coba gunakan foto lain atau link URL.",
      );
    } finally {
      setUploadingCover(false);
      e.target.value = "";
    }
  }

  function updateGallery(idx: number, val: string) {
    onChange((prev) => {
      const next = [...prev.gallery];
      next[idx] = val;
      return { ...prev, gallery: next };
    });
  }

  async function handleGalleryFileChange(
    idx: number,
    e: React.ChangeEvent<HTMLInputElement>,
  ) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMediaError(
        `Pilih file gambar (JPG, PNG, WEBP) untuk Galeri ${idx + 1}.`,
      );
      e.target.value = "";
      return;
    }

    setUploadingGalleryIdx(idx);
    setMediaError("");

    try {
      const dataUrl = await compressImageFile(file, 800, 0.68);
      updateGallery(idx, dataUrl);
    } catch {
      setMediaError(
        `Gagal memproses foto Galeri ${idx + 1}. Coba foto lain atau link URL.`,
      );
    } finally {
      setUploadingGalleryIdx(null);
      e.target.value = "";
    }
  }

  function removeGallery(idx: number) {
    onChange((prev) => ({
      ...prev,
      gallery: prev.gallery.filter((_, i) => i !== idx),
    }));
  }

  function addGallery() {
    onChange((prev) => ({
      ...prev,
      gallery: [...prev.gallery, ""],
    }));
  }

  async function handleMusicFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("audio/")) {
      setMediaError("Pilih file audio (.mp3, .m4a, .wav) untuk musik latar.");
      e.target.value = "";
      return;
    }

    if (file.size > 4 * 1024 * 1024) {
      setMediaError(
        "Ukuran file audio maksimal 4 MB agar tidak memberatkan undangan.",
      );
      e.target.value = "";
      return;
    }

    setUploadingMusic(true);
    setMediaError("");

    try {
      const dataUrl = await readAudioFileAsDataUrl(file);
      setField("music", dataUrl);
    } catch {
      setMediaError("Gagal memuat file audio. Coba gunakan link .mp3.");
    } finally {
      setUploadingMusic(false);
      e.target.value = "";
    }
  }

  function updateGift(
    idx: number,
    field: "bank" | "number" | "owner",
    val: string,
  ) {
    onChange((prev) => {
      const next = prev.gifts.map((g, i) =>
        i === idx ? { ...g, [field]: val } : g,
      );
      return { ...prev, gifts: next };
    });
  }

  function removeGift(idx: number) {
    onChange((prev) => ({
      ...prev,
      gifts: prev.gifts.filter((_, i) => i !== idx),
    }));
  }

  function addGift() {
    onChange((prev) => ({
      ...prev,
      gifts: [...prev.gifts, { bank: "BCA", number: "", owner: "" }],
    }));
  }

  return (
    <div className="space-y-5 pb-12">
      {/* 1. Pilihan 11 Tampilan Undangan */}
      <section className="rounded-2xl border bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-1.5 text-sm font-bold text-gray-900">
            <Sparkles size={16} className="text-emerald-700" /> 1. Pilih
            Tampilan Undangan (11 Template)
          </h2>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2.5">
          {THEMES.map((t) => {
            const active = inv.themeId === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => applyTheme(t)}
                className={`relative flex flex-col overflow-hidden rounded-xl border text-left transition ${
                  active
                    ? "border-emerald-700 ring-2 ring-emerald-700/25"
                    : "border-gray-200 hover:border-gray-400"
                }`}
              >
                {/* Mini Preview Desain */}
                <div
                  className="relative flex h-20 w-full flex-col items-center justify-center p-2"
                  style={{ background: t.bg }}
                >
                  <div
                    className={`flex h-12 w-11 flex-col items-center justify-center border shadow-sm ${
                      t.id === "sakinah-blossom" ||
                      t.id === "mildness" ||
                      t.id === "elegant-light"
                        ? "rounded-t-full"
                        : t.id === "bloom-blue"
                          ? "rounded-full"
                          : t.id === "winter-blue"
                            ? "rounded-2xl border-2"
                            : t.id === "timeless-snapshot"
                              ? "-rotate-3 rounded-sm border-2 border-white"
                              : "rounded-lg"
                    }`}
                    style={{ background: t.surface, borderColor: t.primary }}
                  >
                    <span
                      className="text-[10px] font-bold"
                      style={{ color: t.primary }}
                    >
                      {t.id === "wayang" ? "ꦮꦪꦁ" : "A & B"}
                    </span>
                  </div>
                  <span
                    className="mt-1.5 rounded-full px-2 py-0.5 text-[9px] font-medium"
                    style={{ background: t.primary, color: "#fff" }}
                  >
                    {t.source}
                  </span>
                  {active && (
                    <span className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-700 text-white shadow">
                      <Check size={12} />
                    </span>
                  )}
                </div>

                {/* Label Template */}
                <div className="bg-white p-2.5">
                  <p className="truncate text-xs font-bold text-gray-900">
                    {t.name}
                  </p>
                  <p className="mt-0.5 truncate text-[10px] text-gray-500">
                    {t.tagline}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Font & Foto Cover */}
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-600">
              Gaya Huruf (Font)
            </label>
            <select
              value={inv.fontId}
              onChange={(e) => setField("fontId", e.target.value)}
              className="input"
            >
              {FONTS.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <div className="mb-1 flex items-center justify-between gap-2">
              <label className="text-xs font-medium text-gray-600">
                Foto Cover (URL / File)
              </label>
              <button
                type="button"
                disabled={uploadingCover}
                onClick={() => coverFileRef.current?.click()}
                className="inline-flex items-center gap-1 rounded-md border border-emerald-700/30 bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-100 disabled:opacity-50"
              >
                {uploadingCover ? (
                  <Loader2 size={12} className="animate-spin" />
                ) : (
                  <ImagePlus size={12} />
                )}
                {uploadingCover ? "Memproses..." : "Import File"}
              </button>
              <input
                ref={coverFileRef}
                type="file"
                accept="image/*"
                onChange={handleCoverFileChange}
                className="hidden"
              />
            </div>
            <input
              value={inv.coverPhoto}
              onChange={(e) => setField("coverPhoto", e.target.value)}
              placeholder="https://... atau klik Import File"
              className="input"
            />
          </div>
        </div>

        <div className="mt-3">
          <label className="mb-1 block text-xs font-medium text-gray-600">
            Kutipan / Ayat Pembuka
          </label>
          <textarea
            value={inv.quote}
            onChange={(e) => setField("quote", e.target.value)}
            rows={2}
            placeholder="Dan di antara tanda-tanda kebesaran-Nya..."
            className="input"
          />
        </div>
      </section>

      {/* 2. Data Mempelai */}
      <section className="space-y-3 rounded-2xl border bg-white p-4 shadow-sm">
        <h2 className="text-sm font-bold text-gray-900">2. Data Mempelai</h2>
        <div>
          <label className="mb-1 block text-xs font-medium text-gray-600">
            Nama Panggilan Pasangan
          </label>
          <input
            value={inv.nickname}
            onChange={(e) => setField("nickname", e.target.value)}
            placeholder="Vea & Raka"
            className="input"
          />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-2 rounded-xl bg-gray-50 p-3">
            <p className="text-xs font-semibold text-gray-700">
              Mempelai Wanita
            </p>
            <input
              value={inv.brideName}
              onChange={(e) => setField("brideName", e.target.value)}
              placeholder="Nama Lengkap Wanita"
              className="input"
            />
            <input
              value={inv.brideParents}
              onChange={(e) => setField("brideParents", e.target.value)}
              placeholder="Putri dari Bapak ... & Ibu ..."
              className="input"
            />
          </div>
          <div className="space-y-2 rounded-xl bg-gray-50 p-3">
            <p className="text-xs font-semibold text-gray-700">Mempelai Pria</p>
            <input
              value={inv.groomName}
              onChange={(e) => setField("groomName", e.target.value)}
              placeholder="Nama Lengkap Pria"
              className="input"
            />
            <input
              value={inv.groomParents}
              onChange={(e) => setField("groomParents", e.target.value)}
              placeholder="Putra dari Bapak ... & Ibu ..."
              className="input"
            />
          </div>
        </div>
      </section>

      {/* 3. Waktu & Lokasi */}
      <section className="space-y-3 rounded-2xl border bg-white p-4 shadow-sm">
        <h2 className="text-sm font-bold text-gray-900">
          3. Waktu & Lokasi Acara
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-600">
              Tanggal Akad
            </label>
            <input
              type="date"
              value={inv.akadDate}
              onChange={(e) => setField("akadDate", e.target.value)}
              className="input"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-600">
              Jam Akad
            </label>
            <input
              value={inv.akadTime}
              onChange={(e) => setField("akadTime", e.target.value)}
              placeholder="08:00"
              className="input"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-600">
              Tanggal Resepsi
            </label>
            <input
              type="date"
              value={inv.resepsiDate}
              onChange={(e) => setField("resepsiDate", e.target.value)}
              className="input"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-gray-600">
              Jam Resepsi
            </label>
            <input
              value={inv.resepsiTime}
              onChange={(e) => setField("resepsiTime", e.target.value)}
              placeholder="11:00 - 14:00"
              className="input"
            />
          </div>
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-gray-600">
            Nama Gedung / Tempat
          </label>
          <input
            value={inv.venue}
            onChange={(e) => setField("venue", e.target.value)}
            placeholder="Gedung Serbaguna / Kediaman Mempelai"
            className="input"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-gray-600">
            Alamat Lengkap
          </label>
          <textarea
            value={inv.address}
            onChange={(e) => setField("address", e.target.value)}
            rows={2}
            className="input"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-gray-600">
            Link Google Maps
          </label>
          <input
            value={inv.mapsUrl}
            onChange={(e) => setField("mapsUrl", e.target.value)}
            placeholder="https://maps.google.com/..."
            className="input"
          />
        </div>
      </section>

      {/* 4. Galeri & Musik */}
      <section className="space-y-3 rounded-2xl border bg-white p-4 shadow-sm">
        <h2 className="text-sm font-bold text-gray-900">4. Galeri & Musik</h2>
        <div className="space-y-2">
          {inv.gallery.map((url, idx) => {
            const isUploadingThis = uploadingGalleryIdx === idx;
            return (
              <div key={idx} className="flex items-center gap-2">
                <input
                  value={url}
                  onChange={(e) => updateGallery(idx, e.target.value)}
                  placeholder={`Link Foto Galeri ${idx + 1} (URL / File)`}
                  className="input"
                />
                <button
                  type="button"
                  disabled={isUploadingThis}
                  onClick={() => galleryFileRefs.current[idx]?.click()}
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-emerald-700/30 bg-emerald-50 px-2.5 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 disabled:opacity-50"
                  title={`Import file foto Galeri ${idx + 1}`}
                >
                  {isUploadingThis ? (
                    <Loader2 size={14} className="animate-spin" />
                  ) : (
                    <ImagePlus size={14} />
                  )}
                  <span className="hidden sm:inline">
                    {isUploadingThis ? "..." : "Import"}
                  </span>
                </button>
                <input
                  ref={(el) => {
                    galleryFileRefs.current[idx] = el;
                  }}
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleGalleryFileChange(idx, e)}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => removeGallery(idx)}
                  className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
                  aria-label="Hapus foto"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            );
          })}
        </div>
        <button
          type="button"
          onClick={addGallery}
          className="btn bg-gray-100 text-xs text-gray-800 hover:bg-gray-200"
        >
          <Plus size={14} /> Tambah Foto
        </button>

        <div className="pt-2">
          <div className="mb-1 flex items-center justify-between gap-2">
            <label className="text-xs font-medium text-gray-600">
              Musik Latar (auto-play setelah Buka Undangan)
            </label>
            <button
              type="button"
              disabled={uploadingMusic}
              onClick={() => musicFileRef.current?.click()}
              className="inline-flex items-center gap-1 rounded-md border border-emerald-700/30 bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-100 disabled:opacity-50"
            >
              {uploadingMusic ? (
                <Loader2 size={12} className="animate-spin" />
              ) : (
                <Music size={12} />
              )}
              {uploadingMusic ? "Memuat..." : "Import Audio"}
            </button>
            <input
              ref={musicFileRef}
              type="file"
              accept="audio/*"
              onChange={handleMusicFileChange}
              className="hidden"
            />
          </div>
          <select
            value={isPresetMusic ? inv.music : "custom"}
            onChange={(e) => {
              if (e.target.value !== "custom") {
                setField("music", e.target.value);
              }
            }}
            className="input"
          >
            {PRESET_MUSIC.map((m) => (
              <option key={m.label} value={m.url}>
                {m.label}
              </option>
            ))}
            <option value="custom">Link MP3 / File Audio Custom...</option>
          </select>
          <input
            value={inv.music}
            onChange={(e) => setField("music", e.target.value)}
            placeholder="Tempel link .mp3 atau klik Import Audio..."
            className="input mt-2"
          />
          {mediaError && (
            <p className="mt-1.5 text-[11px] text-red-600">{mediaError}</p>
          )}
        </div>
      </section>

      {/* 5. Amplop Digital */}
      <section className="space-y-3 rounded-2xl border bg-white p-4 shadow-sm">
        <h2 className="text-sm font-bold text-gray-900">5. Amplop Digital</h2>
        {inv.gifts.map((g, idx) => (
          <div key={idx} className="space-y-2 rounded-xl bg-gray-50 p-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-gray-600">
                Rekening #{idx + 1}
              </span>
              <button
                type="button"
                onClick={() => removeGift(idx)}
                className="text-red-500 hover:text-red-700"
              >
                <Trash2 size={14} />
              </button>
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              <input
                value={g.bank}
                onChange={(e) => updateGift(idx, "bank", e.target.value)}
                placeholder="Bank / E-Wallet (BCA, DANA)"
                className="input"
              />
              <input
                value={g.number}
                onChange={(e) => updateGift(idx, "number", e.target.value)}
                placeholder="Nomor Rekening"
                className="input"
              />
            </div>
            <input
              value={g.owner}
              onChange={(e) => updateGift(idx, "owner", e.target.value)}
              placeholder="Nama Pemilik Rekening"
              className="input"
            />
          </div>
        ))}
        <button
          type="button"
          onClick={addGift}
          className="btn bg-gray-100 text-xs text-gray-800 hover:bg-gray-200"
        >
          <Plus size={14} /> Tambah Rekening
        </button>
      </section>
    </div>
  );
}
