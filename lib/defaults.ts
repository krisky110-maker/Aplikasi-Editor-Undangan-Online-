import { Invitation } from "./types";

function futureDate(daysAhead: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysAhead);
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

export function createDefaultInvitation(): Invitation {
  return {
    themeId: "sage",
    fontId: "playfair",
    coverPhoto:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
    nickname: "Rina & Budi",
    groomName: "Budi Santoso",
    groomParents: "Putra dari Bapak Hadi Santoso & Ibu Siti Aminah",
    brideName: "Rina Maharani",
    brideParents: "Putri dari Bapak Agus Wijaya & Ibu Dewi Lestari",
    quote:
      "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri, supaya kamu merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang. (QS. Ar-Rum: 21)",
    akadDate: futureDate(60),
    akadTime: "08:00",
    resepsiDate: futureDate(60),
    resepsiTime: "11:00",
    venue: "Gedung Serbaguna Melati",
    address: "Jl. Melati No. 12, Jakarta Selatan, DKI Jakarta",
    mapsUrl: "https://maps.google.com/?q=Monas+Jakarta",
    gallery: [
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80",
    ],
    music: "",
    gifts: [{ bank: "BCA", number: "1234567890", owner: "Budi Santoso" }],
  };
}
