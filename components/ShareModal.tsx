"use client";

import { useMemo, useRef, useState } from "react";
import * as XLSX from "xlsx";
import {
  CheckCircle2,
  Download,
  FileSpreadsheet,
  Share2,
  Upload,
  Users,
  X,
} from "lucide-react";
import { Invitation } from "@/lib/types";
import { buildGuestLink } from "@/lib/codec";

interface Props {
  inv: Invitation;
  onClose: () => void;
}

function triggerBlobDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  setTimeout(() => {
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, 1500);
}

function isLocalUrl(u: string) {
  return (
    u.includes("localhost") ||
    u.includes("127.0.0.1") ||
    /https?:\/\/192\.168\./.test(u) ||
    /https?:\/\/10\./.test(u)
  );
}

function appendGuestParam(baseUrl: string, guestName: string): string {
  const cleanName = guestName.trim();
  const separator = baseUrl.includes("?") ? "&" : "?";
  if (!cleanName) return `${baseUrl}${separator}to=`;
  return `${baseUrl}${separator}to=${encodeURIComponent(cleanName)}`;
}

function buildWhatsAppMessage(name: string, link: string, sender: string) {
  return [
    "_Assalamualaikum Warahmatullahi Wabarakatuh_",
    "",
    `Tanpa mengurangi rasa hormat, perkenankan kami mengundang Bapak/Ibu/Saudara/i *${name}* untuk menghadiri acara kami.`,
    "",
    "*Berikut link undangan kami*, untuk info lengkap dari acara bisa kunjungi :",
    "",
    link,
    "",
    "*Harap dibuka dengan chrome*",
    "",
    "Merupakan suatu kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan untuk hadir dan memberikan doa restu.",
    "",
    "*Mohon maaf perihal undangan hanya di bagikan melalui pesan ini.*",
    "",
    "Terima kasih banyak atas perhatiannya.",
    "",
    "_Wassalamualaikum Warahmatullahi Wabarakatuh_",
    "",
    "Salam Hormat",
    sender,
  ].join("\n");
}

export default function ShareModal({ inv, onClose }: Props) {
  const [guests, setGuests] = useState<string[]>([]);
  const [extraDataMap, setExtraDataMap] = useState<
    Record<string, Record<string, string>>
  >({});
  const [extraColumns, setExtraColumns] = useState<string[]>([]);
  const [shortenOnExport, setShortenOnExport] = useState(true);
  const [downloadingTemplate, setDownloadingTemplate] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{
    type: "ok" | "warn";
    text: string;
  } | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const origin = typeof window !== "undefined" ? window.location.origin : "";

  const guestLinks = useMemo(() => {
    return guests.map((name) => ({
      name,
      url: buildGuestLink(origin, inv, name),
    }));
  }, [guests, origin, inv]);

  async function tryShorten(rawUrl: string): Promise<string> {
    if (!shortenOnExport || isLocalUrl(rawUrl)) return rawUrl;
    try {
      const res = await fetch("/api/shorten", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: rawUrl }),
      });
      if (!res.ok) return rawUrl;
      const data = await res.json();
      if (data?.shortUrl && String(data.shortUrl).startsWith("http")) {
        return String(data.shortUrl);
      }
      return rawUrl;
    } catch {
      return rawUrl;
    }
  }

  // 1. Download Template Excel (Otomatis Link Pendek + Pesan WA)
  async function handleDownloadTemplate() {
    setDownloadingTemplate(true);
    try {
      const rawBaseUrl = buildGuestLink(origin, inv);
      const baseUrl = await tryShorten(rawBaseUrl);
      const senderName = (inv.nickname || "Pengantin").trim();

      const sampleRows = [
        { No: 1, "Nama Tamu": "Budi Santoso", Keterangan: "Teman Kuliah" },
        { No: 2, "Nama Tamu": "Siti Aminah", Keterangan: "Rekan Kerja" },
        {
          No: 3,
          "Nama Tamu": "Keluarga Besar Bapak Ahmad",
          Keterangan: "Keluarga",
        },
      ];

      const templateRows: Array<Array<string | number>> = [
        ["No", "Nama Tamu", "Keterangan", "Link Undangan", "Pesan WhatsApp"],
        ...sampleRows.map((row) => [
          row.No,
          row["Nama Tamu"],
          row.Keterangan,
          "",
          "",
        ]),
      ];

      const ws = XLSX.utils.aoa_to_sheet(templateRows);
      ws["!cols"] = [
        { wch: 6 },
        { wch: 30 },
        { wch: 22 },
        { wch: 48 },
        { wch: 70 },
      ];
      ws["!autofilter"] = { ref: "A1:E501" };

      const formulaPrefix = `${baseUrl}${baseUrl.includes("?") ? "&" : "?"}to=`;
      const excelSafePrefix = formulaPrefix.replace(/"/g, '""');
      const excelSafeSender = senderName.replace(/"/g, '""');

      for (let rowNumber = 2; rowNumber <= 501; rowNumber += 1) {
        const noCell = `A${rowNumber}`;
        const nameCell = `B${rowNumber}`;
        const linkCell = `D${rowNumber}`;
        const waCell = `E${rowNumber}`;

        if (rowNumber >= 5) {
          ws[noCell] = {
            t: "n",
            v: rowNumber - 1,
            z: "0",
          };
        }

        const sampleName =
          rowNumber <= 4 ? sampleRows[rowNumber - 2]["Nama Tamu"] : "";
        const sampleLink = sampleName
          ? appendGuestParam(baseUrl, sampleName)
          : "";
        const sampleWa = sampleName
          ? buildWhatsAppMessage(sampleName, sampleLink, senderName)
          : "";

        ws[linkCell] = {
          t: "s",
          f: `IF(TRIM(${nameCell})="","","${excelSafePrefix}"&SUBSTITUTE(SUBSTITUTE(TRIM(${nameCell}),"&","%26")," ","%20"))`,
          ...(sampleLink ? { v: sampleLink } : {}),
        };

        ws[waCell] = {
          t: "s",
          f: [
            `IF(TRIM(${nameCell})="","",`,
            `"_Assalamualaikum Warahmatullahi Wabarakatuh_"&CHAR(10)&CHAR(10)&`,
            `"Tanpa mengurangi rasa hormat, perkenankan kami mengundang Bapak/Ibu/Saudara/i *"&TRIM(${nameCell})&"* untuk menghadiri acara kami."&CHAR(10)&CHAR(10)&`,
            `"*Berikut link undangan kami*, untuk info lengkap dari acara bisa kunjungi :"&CHAR(10)&CHAR(10)&`,
            `${linkCell}&CHAR(10)&CHAR(10)&`,
            `"*Harap dibuka dengan chrome*"&CHAR(10)&CHAR(10)&`,
            `"Merupakan suatu kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan untuk hadir dan memberikan doa restu."&CHAR(10)&CHAR(10)&`,
            `"*Mohon maaf perihal undangan hanya di bagikan melalui pesan ini.*"&CHAR(10)&CHAR(10)&`,
            `"Terima kasih banyak atas perhatiannya."&CHAR(10)&CHAR(10)&`,
            `"_Wassalamualaikum Warahmatullahi Wabarakatuh_"&CHAR(10)&CHAR(10)&`,
            `"Salam Hormat"&CHAR(10)&"${excelSafeSender}")`,
          ].join(""),
          ...(sampleWa ? { v: sampleWa } : {}),
        };
      }

      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Template Tamu");

      const out = XLSX.write(wb, { bookType: "xlsx", type: "array" });
      const blob = new Blob([out], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
      triggerBlobDownload(blob, "template-daftar-tamu.xlsx");

      const isShortened = baseUrl !== rawBaseUrl;
      setStatusMsg({
        type: "ok",
        text: isShortened
          ? "Template Excel dengan link pendek & pesan WhatsApp otomatis berhasil diunduh. Customer cukup mengisi kolom Nama Tamu."
          : "Template Excel dengan link & pesan WhatsApp otomatis berhasil diunduh.",
      });
    } catch {
      setStatusMsg({
        type: "warn",
        text: "Gagal mengunduh template Excel. Pastikan izin unduhan file di browser aktif.",
      });
    } finally {
      setDownloadingTemplate(false);
    }
  }

  // 2. Import File Excel yang Sudah Diedit
  async function handleImportExcel(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const buffer = await file.arrayBuffer();
      const wb = XLSX.read(buffer, { type: "array" });
      const firstSheet = wb.SheetNames[0];
      const ws = wb.Sheets[firstSheet];
      const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(ws, {
        defval: "",
      });

      if (rows.length === 0) {
        setStatusMsg({
          type: "warn",
          text: "File Excel kosong. Pastikan ada data nama tamu di dalamnya.",
        });
        return;
      }

      const headers = Object.keys(rows[0]);
      const nameKey =
        headers.find((h) => /nama|name|tamu|guest/i.test(h)) ||
        headers.find((h) => !/^(no|nomor|id|link)$/i.test(h.trim())) ||
        headers[0];

      const otherKeys = headers.filter(
        (h) =>
          h !== nameKey &&
          !/^(no|nomor|link|link undangan|pesan whatsapp)$/i.test(h.trim()),
      );

      const importedNames: string[] = [];
      const newExtraMap: Record<string, Record<string, string>> = {};

      for (const row of rows) {
        const rawName = String(row[nameKey] ?? "").trim();
        if (!rawName) continue;
        importedNames.push(rawName);

        const extras: Record<string, string> = {};
        for (const k of otherKeys) {
          extras[k] = String(row[k] ?? "").trim();
        }
        newExtraMap[rawName] = extras;
      }

      if (importedNames.length === 0) {
        setStatusMsg({
          type: "warn",
          text: "Tidak ada nama tamu yang terbaca dari file Excel.",
        });
        return;
      }

      setExtraColumns(otherKeys);
      setExtraDataMap(newExtraMap);
      setGuests(importedNames);
      setStatusMsg({
        type: "ok",
        text: `Berhasil mengimpor ${importedNames.length} nama tamu. Klik "3. Download Excel (+ Link & Pesan)" untuk mengunduh hasilnya.`,
      });
    } catch {
      setStatusMsg({
        type: "warn",
        text: "Gagal membaca file Excel. Pastikan format file adalah .xlsx, .xls, atau .csv.",
      });
    } finally {
      e.target.value = "";
    }
  }

  // 3. Download hasil Excel dengan link dan pesan WhatsApp
  async function handleExportExcel() {
    if (guests.length === 0) {
      setStatusMsg({
        type: "warn",
        text: "Belum ada data tamu. Klik tombol 2. Import File Excel terlebih dahulu.",
      });
      return;
    }

    setDownloading(true);
    try {
      const orderedHeaders = [
        "No",
        "Nama Tamu",
        ...extraColumns,
        "Link Undangan",
        "Pesan WhatsApp",
      ];

      const rawBaseUrl = buildGuestLink(origin, inv);
      const shortenedBase = await tryShorten(rawBaseUrl);
      const canAppendToBase =
        shortenedBase !== rawBaseUrl && shortenedBase.includes("/s/");

      const resolvedLinks = canAppendToBase
        ? guests.map((name) => ({
            name,
            url: appendGuestParam(shortenedBase, name),
          }))
        : await Promise.all(
            guests.map(async (name) => {
              const rawGuestUrl = appendGuestParam(rawBaseUrl, name);
              const finalUrl = await tryShorten(rawGuestUrl);
              return { name, url: finalUrl };
            }),
          );

      const exportRows = resolvedLinks.map((item, idx) => {
        const extras = extraDataMap[item.name] || {};
        const row: Record<string, string | number> = {
          No: idx + 1,
          "Nama Tamu": item.name,
        };

        for (const col of extraColumns) {
          row[col] = extras[col] ?? "";
        }

        row["Link Undangan"] = item.url;
        row["Pesan WhatsApp"] = buildWhatsAppMessage(
          item.name,
          item.url,
          inv.nickname || "Pengantin",
        );
        return row;
      });

      const ws = XLSX.utils.json_to_sheet(exportRows, {
        header: orderedHeaders,
      });
      ws["!cols"] = [
        { wch: 6 },
        { wch: 30 },
        ...extraColumns.map(() => ({ wch: 22 })),
        { wch: 48 },
        { wch: 70 },
      ];

      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Link Undangan Tamu");

      const safeSlug = (inv.nickname || "undangan")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

      const fileName = `daftar-link-tamu-${safeSlug || "undangan"}.xlsx`;

      try {
        const out = XLSX.write(wb, { bookType: "xlsx", type: "array" });
        const blob = new Blob([out], {
          type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        });
        triggerBlobDownload(blob, fileName);
      } catch {
        const csvStr = XLSX.utils.sheet_to_csv(ws);
        const csvBlob = new Blob(["\uFEFF" + csvStr], {
          type: "text/csv;charset=utf-8;",
        });
        triggerBlobDownload(csvBlob, fileName.replace(/\.xlsx$/, ".csv"));
      }

      const anyShortened = resolvedLinks.some(
        (r) => r.url.includes("/s/") || r.url.includes("tinyurl.com"),
      );
      setStatusMsg({
        type: "ok",
        text: anyShortened
          ? `File Excel berisi ${exportRows.length} tamu dengan link pendek dan pesan WhatsApp siap salin berhasil diunduh.`
          : `File Excel berisi ${exportRows.length} tamu dengan link dan pesan WhatsApp siap salin berhasil diunduh.`,
      });
    } catch (err) {
      const detail =
        err instanceof Error
          ? err.message
          : "Terjadi kesalahan saat membuat file.";
      setStatusMsg({
        type: "warn",
        text: `Gagal mengunduh file: ${detail}. Jika memakai foto/audio import berukuran besar, coba pakai link URL foto agar ukuran link lebih ringan.`,
      });
    } finally {
      setDownloading(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl"
      >
        {/* Header Modal */}
        <div className="flex items-center justify-between border-b px-5 py-4">
          <h2 className="flex items-center gap-2 text-base font-bold text-gray-900">
            <Share2 size={18} className="text-emerald-700" /> Bagikan Undangan
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 hover:text-gray-800"
            aria-label="Tutup"
          >
            <X size={18} />
          </button>
        </div>

        {/* Isi Modal */}
        <div className="space-y-4 p-5">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4">
            <p className="flex items-center gap-1.5 text-xs font-bold text-emerald-900">
              <FileSpreadsheet size={16} /> Kelola Daftar Tamu via Excel (.xlsx)
            </p>
            <p className="mt-1 text-xs leading-relaxed text-emerald-800/85">
              Unduh template Excel, isi daftar nama tamu (kolom Link & Pesan WA
              otomatis terisi), atau impor kembali untuk ekspor massal.
            </p>

            <label className="mt-3 flex cursor-pointer items-center gap-2 text-xs text-emerald-950">
              <input
                type="checkbox"
                checked={shortenOnExport}
                onChange={(e) => setShortenOnExport(e.target.checked)}
                className="rounded border-emerald-700 text-emerald-700 focus:ring-emerald-700"
              />
              <span>Pendekkan link otomatis saat export</span>
            </label>

            <div className="mt-3.5 flex flex-col gap-2">
              <button
                type="button"
                onClick={handleDownloadTemplate}
                disabled={downloadingTemplate}
                className="btn w-full justify-center border border-gray-300 bg-white text-xs text-gray-800 hover:bg-gray-100 disabled:opacity-50"
              >
                <Download size={15} />{" "}
                {downloadingTemplate
                  ? "Menyiapkan Template..."
                  : "1. Download Template Excel"}
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="btn w-full justify-center border border-emerald-700 bg-white text-xs text-emerald-800 hover:bg-emerald-50"
              >
                <Upload size={15} /> 2. Import File Excel
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".xlsx,.xls,.csv"
                onChange={handleImportExcel}
                className="hidden"
              />

              <button
                type="button"
                onClick={handleExportExcel}
                disabled={guests.length === 0 || downloading}
                className="btn w-full justify-center bg-emerald-700 text-xs text-white hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <FileSpreadsheet size={15} />{" "}
                {downloading
                  ? "Memproses & Memendekkan Link..."
                  : "3. Download Excel (+ Link & Pesan)"}
              </button>
            </div>
          </div>

          {/* Ringkasan Data Hasil Import */}
          {guestLinks.length > 0 && (
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-3">
              <p className="flex items-center gap-1.5 text-xs font-bold text-gray-800">
                <CheckCircle2 size={14} className="text-emerald-700" />
                <Users size={14} className="text-gray-600" />{" "}
                {guestLinks.length} Tamu Siap Diunduh
              </p>
              <p className="mt-1 truncate text-[11px] text-gray-500">
                {guestLinks
                  .slice(0, 4)
                  .map((g) => g.name)
                  .join(", ")}
                {guestLinks.length > 4
                  ? `, +${guestLinks.length - 4} lainnya`
                  : ""}
              </p>
            </div>
          )}

          {statusMsg && (
            <p
              className={`rounded-lg border px-3 py-2.5 text-xs leading-relaxed ${
                statusMsg.type === "ok"
                  ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                  : "border-amber-200 bg-amber-50 text-amber-800"
              }`}
            >
              {statusMsg.text}
            </p>
          )}

          <p className="text-[11px] text-gray-500">
            Tips: gunakan link URL foto (bukan import file besar) agar string
            link lebih ringan dan proses pemendekan link instan.
          </p>
        </div>
      </div>
    </div>
  );
}
