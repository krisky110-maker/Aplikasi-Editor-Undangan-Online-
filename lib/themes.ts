export type TemplateId =
  | "sakinah-blossom"
  | "celestial-love"
  | "crimson-heritage"
  | "serein"
  | "timeless-snapshot"
  | "mildness"
  | "snap-photo"
  | "elegant-light"
  | "bloom-blue"
  | "wayang"
  | "winter-blue";

export interface Theme {
  id: TemplateId;
  name: string;
  source: "Marrycene" | "Wevitation" | "Datengdong";
  tagline: string;
  bg: string;
  surface: string;
  primary: string;
  text: string;
  accent: string;
  defaultFont: string;
}

export interface FontOption {
  id: string;
  name: string;
  css: string;
}

export const FONTS: FontOption[] = [
  {
    id: "serif",
    name: "Playfair Editorial",
    css: "'Playfair Display', Georgia, serif",
  },
  {
    id: "cormorant",
    name: "Cormorant Klasik",
    css: "'Cormorant Garamond', Georgia, serif",
  },
  {
    id: "script",
    name: "Great Vibes Kaligrafi",
    css: "'Great Vibes', 'Brush Script MT', cursive",
  },
  {
    id: "sans",
    name: "Modern Minimalis",
    css: "'Plus Jakarta Sans', system-ui, sans-serif",
  },
];

export const THEMES: Theme[] = [
  {
    id: "sakinah-blossom",
    name: "1. Sakinah Blossom",
    source: "Marrycene",
    tagline: "Kubah Islami & Floral Pastel",
    bg: "#fdf6f7",
    surface: "#ffffff",
    primary: "#b05a6d",
    text: "#3a2228",
    accent: "#eccbd2",
    defaultFont: "cormorant",
  },
  {
    id: "celestial-love",
    name: "2. Celestial Love",
    source: "Marrycene",
    tagline: "Langit Malam & Bintang Emas",
    bg: "#0b1120",
    surface: "#141e33",
    primary: "#d4af37",
    text: "#f1f5f9",
    accent: "#334873",
    defaultFont: "serif",
  },
  {
    id: "crimson-heritage",
    name: "3. Crimson Heritage",
    source: "Marrycene",
    tagline: "Adat Marun Songket & Emas",
    bg: "#2b0910",
    surface: "#3d0f19",
    primary: "#dfa955",
    text: "#fdf4ed",
    accent: "#822b3b",
    defaultFont: "cormorant",
  },
  {
    id: "serein",
    name: "4. Serein",
    source: "Wevitation",
    tagline: "Editorial Warm Sand & Dock Menu",
    bg: "#f5f1ea",
    surface: "#ffffff",
    primary: "#6b5844",
    text: "#2c241d",
    accent: "#d8cbb8",
    defaultFont: "serif",
  },
  {
    id: "timeless-snapshot",
    name: "5. Timeless Snapshot",
    source: "Wevitation",
    tagline: "Bingkai Polaroid & Kertas Film",
    bg: "#f2efe9",
    surface: "#ffffff",
    primary: "#242424",
    text: "#171717",
    accent: "#cfc9be",
    defaultFont: "serif",
  },
  {
    id: "mildness",
    name: "6. Mildness",
    source: "Wevitation",
    tagline: "Sage Linen & Lengkung Organik",
    bg: "#f2f4ef",
    surface: "#ffffff",
    primary: "#556b58",
    text: "#242e26",
    accent: "#cdd6cc",
    defaultFont: "cormorant",
  },
  {
    id: "snap-photo",
    name: "7. Snap Photo",
    source: "Wevitation",
    tagline: "Majalah Modern & Grid Foto",
    bg: "#f6f5f3",
    surface: "#ffffff",
    primary: "#3f3b36",
    text: "#1c1a17",
    accent: "#dcd7ce",
    defaultFont: "sans",
  },
  {
    id: "elegant-light",
    name: "8. Elegant Light",
    source: "Wevitation",
    tagline: "Putih Mutiara & Monogram Emas",
    bg: "#fcfaf7",
    surface: "#ffffff",
    primary: "#9c7c4c",
    text: "#2e2820",
    accent: "#e6dcc8",
    defaultFont: "cormorant",
  },
  {
    id: "bloom-blue",
    name: "9. Bloom Blue",
    source: "Wevitation",
    tagline: "Biru Hydrangea & Porselen",
    bg: "#f0f5fa",
    surface: "#ffffff",
    primary: "#3b658c",
    text: "#1c2d3d",
    accent: "#c2d6ea",
    defaultFont: "serif",
  },
  {
    id: "wayang",
    name: "10. Wayang",
    source: "Wevitation",
    tagline: "Keraton Jawa Sogan & Gunungan",
    bg: "#19120d",
    surface: "#241a13",
    primary: "#cfa355",
    text: "#f6eee3",
    accent: "#6e512e",
    defaultFont: "cormorant",
  },
  {
    id: "winter-blue",
    name: "11. Winter Blue",
    source: "Datengdong",
    tagline: "Biru Es Kristal & Slate Navy",
    bg: "#eaf2f8",
    surface: "#ffffff",
    primary: "#1e4e79",
    text: "#13293d",
    accent: "#b5d2e8",
    defaultFont: "serif",
  },
];

export function getTheme(id?: string): Theme {
  return THEMES.find((t) => t.id === id) ?? THEMES[0];
}

export function getFont(id?: string): FontOption {
  return FONTS.find((f) => f.id === id) ?? FONTS[0];
}
