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
  | "winter-blue"
  | "royal-ivory";

export interface Theme {
  id: TemplateId;
  name: string;
  description: string;
  bg: string;
  surface: string;
  primary: string;
  text: string;
  accent: string;
}

export interface FontOption {
  id: string;
  name: string;
  css: string;
}

export const THEMES: Theme[] = [
  {
    id: "sakinah-blossom",
    name: "1. Sakinah Blossom",
    description: "Kubah Islami & Floral Pastel",
    bg: "#fdf6f7",
    surface: "#ffffff",
    primary: "#b85d6f",
    text: "#3f262c",
    accent: "#ebc7cf",
  },
  {
    id: "celestial-love",
    name: "2. Celestial Love",
    description: "Langit Malam & Bintang Emas",
    bg: "#0b1120",
    surface: "#131c31",
    primary: "#d4af37",
    text: "#f8fafc",
    accent: "#293552",
  },
  {
    id: "crimson-heritage",
    name: "3. Crimson Heritage",
    description: "Adat Marun Songket & Emas",
    bg: "#2b0910",
    surface: "#3d0e18",
    primary: "#dfa955",
    text: "#fdf6ec",
    accent: "#6e2232",
  },
  {
    id: "serein",
    name: "4. Serein",
    description: "Editorial Warm Sand & Countdown",
    bg: "#f6f1ea",
    surface: "#fffdf9",
    primary: "#8c6d53",
    text: "#2c241e",
    accent: "#dfd3c3",
  },
  {
    id: "timeless-snapshot",
    name: "5. Timeless Snapshot",
    description: "Bingkai Polaroid & Kertas Film",
    bg: "#f4f1ea",
    surface: "#ffffff",
    primary: "#2d2a26",
    text: "#1f1d1a",
    accent: "#d6cfc2",
  },
  {
    id: "mildness",
    name: "6. Mildness",
    description: "Sage Linen & Lengkung Organik",
    bg: "#f2f5f0",
    surface: "#ffffff",
    primary: "#5c7457",
    text: "#253023",
    accent: "#cdd8c8",
  },
  {
    id: "snap-photo",
    name: "7. Snap Photo",
    description: "Majalah Modern & Floating Card",
    bg: "#f7f7f5",
    surface: "#ffffff",
    primary: "#1f2937",
    text: "#111827",
    accent: "#e5e7eb",
  },
  {
    id: "elegant-light",
    name: "8. Elegant Light",
    description: "Putih Mutiara & Monogram Emas",
    bg: "#fcfbf8",
    surface: "#ffffff",
    primary: "#b08d57",
    text: "#2c2620",
    accent: "#e6dcc8",
  },
  {
    id: "bloom-blue",
    name: "9. Bloom Blue",
    description: "Biru Hydrangea & Oval Porselen",
    bg: "#f3f7fc",
    surface: "#ffffff",
    primary: "#3b6ea5",
    text: "#1e324a",
    accent: "#c5d9ef",
  },
  {
    id: "wayang",
    name: "10. Wayang",
    description: "Keraton Jawa Sogan & Gunungan",
    bg: "#19120d",
    surface: "#261b14",
    primary: "#d4a359",
    text: "#f7efe4",
    accent: "#4d3829",
  },
  {
    id: "winter-blue",
    name: "11. Winter Blue",
    description: "Biru Es Kristal & Slate Navy",
    bg: "#eef6fc",
    surface: "#ffffff",
    primary: "#1e4e79",
    text: "#15324d",
    accent: "#bfd9ee",
  },
  {
    id: "royal-ivory",
    name: "12. Royal Ivory",
    description: "Ivory Silk & Champagne Gold",
    bg: "#f8f3eb",
    surface: "#fffdf9",
    primary: "#9e7b47",
    text: "#2d2419",
    accent: "#e3d3b8",
  },
];

export const FONTS: FontOption[] = [
  {
    id: "playfair",
    name: "Playfair Display (Klasik Mewah)",
    css: "'Playfair Display', Georgia, serif",
  },
  {
    id: "cormorant",
    name: "Cormorant Garamond (Editorial)",
    css: "'Cormorant Garamond', Georgia, serif",
  },
  {
    id: "cinzel",
    name: "Cinzel (Royal Serif)",
    css: "'Cinzel', Georgia, serif",
  },
  {
    id: "great-vibes",
    name: "Great Vibes (Kaligrafi Romantis)",
    css: "'Great Vibes', cursive",
  },
  {
    id: "lora",
    name: "Lora (Modern Serif)",
    css: "'Lora', Georgia, serif",
  },
  {
    id: "jakarta",
    name: "Plus Jakarta Sans (Minimalis)",
    css: "'Plus Jakarta Sans', sans-serif",
  },
];

export function getTheme(id?: string): Theme {
  return THEMES.find((t) => t.id === id) || THEMES[0];
}

export function getFont(id?: string): FontOption {
  return FONTS.find((f) => f.id === id) || FONTS[0];
}
