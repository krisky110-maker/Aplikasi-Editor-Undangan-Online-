import * as XLSX from "xlsx";

function escapeExcelStr(value: string): string {
  return value.replace(/"/g, '""');
}

export function buildGuestLink(shareUrl: string, guestName: string): string {
  const cleanName = guestName.trim();
  const separator = shareUrl.includes("?") ? "&" : "?";
  if (!cleanName) return `${shareUrl}${separator}to=`;
  return `${shareUrl}${separator}to=${encodeURIComponent(cleanName)}`;
}

export function buildWhatsappMessage(
  shareUrl: string,
  coupleName: string,
  guestName = "Siti Aminah",
): string {
  const link = buildGuestLink(shareUrl, guestName);
  return [
    "_Assalamualaikum Warahmatullahi Wabarakatuh_",
    "",
    `Tanpa mengurangi rasa hormat, perkenankan kami mengundang Bapak/Ibu/Saudara/i *${guestName.trim() || "Tamu Undangan"}* untuk menghadiri acara kami.`,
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
    coupleName.trim() || "Mempelai",
  ].join("\n");
}

export function downloadGuestExcelTemplate(
  shareUrl: string,
  coupleName: string,
  maxRows = 300,
) {
  const separator = shareUrl.includes("?") ? "&" : "?";
  const baseToUrl = escapeExcelStr(`${shareUrl}${separator}to=`);
  const safeCouple = escapeExcelStr(coupleName.trim() || "Mempelai");

  const ws: XLSX.WorkSheet = {};

  ws["A1"] = { t: "s", v: "Nama Tamu (Isi di sini)" };
  ws["B1"] = { t: "s", v: "Link Undangan (Otomatis)" };
  ws["C1"] = { t: "s", v: "Pesan WhatsApp Siap Kirim (Otomatis)" };

  ws["A2"] = { t: "s", v: "Siti Aminah" };

  for (let row = 2; row <= maxRows; row++) {
    const linkFormula = `IF(TRIM(A${row})="","","${baseToUrl}"&SUBSTITUTE(SUBSTITUTE(TRIM(A${row}),"&","%26")," ","%20"))`;

    const waFormula = [
      `IF(TRIM(A${row})="","",`,
      `"_Assalamualaikum Warahmatullahi Wabarakatuh_"&CHAR(10)&CHAR(10)&`,
      `"Tanpa mengurangi rasa hormat, perkenankan kami mengundang Bapak/Ibu/Saudara/i *"&TRIM(A${row})&"* untuk menghadiri acara kami."&CHAR(10)&CHAR(10)&`,
      `"*Berikut link undangan kami*, untuk info lengkap dari acara bisa kunjungi :"&CHAR(10)&CHAR(10)&`,
      `B${row}&CHAR(10)&CHAR(10)&`,
      `"*Harap dibuka dengan chrome*"&CHAR(10)&CHAR(10)&`,
      `"Merupakan suatu kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan untuk hadir dan memberikan doa restu."&CHAR(10)&CHAR(10)&`,
      `"*Mohon maaf perihal undangan hanya di bagikan melalui pesan ini.*"&CHAR(10)&CHAR(10)&`,
      `"Terima kasih banyak atas perhatiannya."&CHAR(10)&CHAR(10)&`,
      `"_Wassalamualaikum Warahmatullahi Wabarakatuh_"&CHAR(10)&CHAR(10)&`,
      `"Salam Hormat"&CHAR(10)&"${safeCouple}")`,
    ].join("");

    ws[`B${row}`] = {
      t: "s",
      f: linkFormula,
      v: row === 2 ? buildGuestLink(shareUrl, "Siti Aminah") : "",
    };

    ws[`C${row}`] = {
      t: "s",
      f: waFormula,
      v:
        row === 2
          ? buildWhatsappMessage(shareUrl, coupleName, "Siti Aminah")
          : "",
      s: { alignment: { wrapText: true, vertical: "top" } },
    };
  }

  ws["!ref"] = `A1:C${maxRows}`;
  ws["!cols"] = [{ wch: 28 }, { wch: 48 }, { wch: 68 }];

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Daftar Tamu");

  const slugName = (coupleName || "undangan")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  XLSX.writeFile(wb, `template-tamu-${slugName}.xlsx`);
}
