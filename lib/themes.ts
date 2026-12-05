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
  | "royal-ivory"
  | "romantic-botanical"
  | "premium-2"
  | "premium-3"
  | "blue-blossom";

export interface Theme {
  id: TemplateId;
  name: string;
  source: string;
  tagline: string;
  description: string;
  defaultFont: string;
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
    source: "Islami",
    tagline: "Kubah Islami & Floral Pastel",
    description: "Kubah Islami & Floral Pastel",
    defaultFont: "playfair",
    bg: "#fdf6f7",
    surface: "#ffffff",
    primary: "#b85d6f",
    text: "#3f262c",
    accent: "#ebc7cf",
  },
  {
    id: "celestial-love",
    name: "2. Celestial Love",
    source: "Luxury",
    tagline: "Langit Malam & Bintang Emas",
    description: "Langit Malam & Bintang Emas",
    defaultFont: "cinzel",
    bg: "#0b1120",
    surface: "#131c31",
    primary: "#d4af37",
    text: "#f8fafc",
    accent: "#293552",
  },
  {
    id: "crimson-heritage",
    name: "3. Crimson Heritage",
    source: "Adat",
    tagline: "Adat Marun Songket & Emas",
    description: "Adat Marun Songket & Emas",
    defaultFont: "cinzel",
    bg: "#2b0910",
    surface: "#3d0e18",
    primary: "#dfa955",
    text: "#fdf6ec",
    accent: "#6e2232",
  },
  {
    id: "serein",
    name: "4. Serein",
    source: "OurWedding",
    tagline: "Editorial Warm Sand & Countdown",
    description: "Editorial Warm Sand & Countdown",
    defaultFont: "cormorant",
    bg: "#f6f1ea",
    surface: "#fffdf9",
    primary: "#8c6d53",
    text: "#2c241e",
    accent: "#dfd3c3",
  },
  {
    id: "timeless-snapshot",
    name: "5. Timeless Snapshot",
    source: "Katsudoto",
    tagline: "Bingkai Polaroid & Kertas Film",
    description: "Bingkai Polaroid & Kertas Film",
    defaultFont: "lora",
    bg: "#f4f1ea",
    surface: "#ffffff",
    primary: "#2d2a26",
    text: "#1f1d1a",
    accent: "#d6cfc2",
  },
  {
    id: "mildness",
    name: "6. Mildness",
    source: "Katsudoto",
    tagline: "Sage Linen & Lengkung Organik",
    description: "Sage Linen & Lengkung Organik",
    defaultFont: "cormorant",
    bg: "#f2f5f0",
    surface: "#ffffff",
    primary: "#5c7457",
    text: "#253023",
    accent: "#cdd8c8",
  },
  {
    id: "snap-photo",
    name: "7. Snap Photo",
    source: "Katsudoto",
    tagline: "Majalah Modern & Floating Card",
    description: "Majalah Modern & Floating Card",
    defaultFont: "jakarta",
    bg: "#f7f7f5",
    surface: "#ffffff",
    primary: "#1f2937",
    text: "#111827",
    accent: "#e5e7eb",
  },
  {
    id: "elegant-light",
    name: "8. Elegant Light",
    source: "Katsudoto",
    tagline: "Putih Mutiara & Monogram Emas",
    description: "Putih Mutiara & Monogram Emas",
    defaultFont: "playfair",
    bg: "#fcfbf8",
    surface: "#ffffff",
    primary: "#b08d57",
    text: "#2c2620",
    accent: "#e6dcc8",
  },
  {
    id: "bloom-blue",
    name: "9. Bloom Blue",
    source: "Katsudoto",
    tagline: "Biru Hydrangea & Oval Porselen",
    description: "Biru Hydrangea & Oval Porselen",
    defaultFont: "playfair",
    bg: "#f3f7fc",
    surface: "#ffffff",
    primary: "#3b6ea5",
    text: "#1e324a",
    accent: "#c5d9ef",
  },
  {
    id: "wayang",
    name: "10. Wayang",
    source: "Katsudoto",
    tagline: "Keraton Jawa Sogan & Gunungan",
    description: "Keraton Jawa Sogan & Gunungan",
    defaultFont: "cinzel",
    bg: "#19120d",
    surface: "#261b14",
    primary: "#d4a359",
    text: "#f7efe4",
    accent: "#4d3829",
  },
  {
    id: "winter-blue",
    name: "11. Winter Blue",
    source: "Datengdong",
    tagline: "Biru Es Kristal & Slate Navy",
    description: "Biru Es Kristal & Slate Navy",
    defaultFont: "playfair",
    bg: "#eef6fc",
    surface: "#ffffff",
    primary: "#1e4e79",
    text: "#15324d",
    accent: "#bfd9ee",
  },
  {
    id: "royal-ivory",
    name: "12. Royal Ivory",
    source: "WebsiteInvite",
    tagline: "Ivory Silk & Champagne Gold",
    description: "Ivory Silk & Champagne Gold",
    defaultFont: "cormorant",
    bg: "#f8f3eb",
    surface: "#fffdf9",
    primary: "#9e7b47",
    text: "#2d2419",
    accent: "#e3d3b8",
  },
  {
    id: "romantic-botanical",
    name: "13. Romantic Botanical",
    source: "Botanical",
    tagline: "Taman Romantis & Daun Zaitun",
    description: "Taman Romantis & Daun Zaitun",
    defaultFont: "great-vibes",
    bg: "#f4f7f2",
    surface: "#ffffff",
    primary: "#4a6b53",
    text: "#1f2e24",
    accent: "#c8d9c5",
  },
  {
    id: "premium-2",
    name: "14. Noir Luxe (Premium 2)",
    source: "WebsiteInvite",
    tagline: "Dark Charcoal & Champagne Gold",
    description: "Dark Charcoal & Champagne Gold",
    defaultFont: "cinzel",
    bg: "#11100f",
    surface: "#1a1816",
    primary: "#d6b475",
    text: "#f5efe6",
    accent: "#3b3328",
  },
  {
    id: "premium-3",
    name: "15. Sage Velvet (Premium 3)",
    source: "WebsiteInvite",
    tagline: "Alabaster Cream & Olive Sage",
    description: "Alabaster Cream & Olive Sage",
    defaultFont: "cormorant",
    bg: "#faf7f2",
    surface: "#ffffff",
    primary: "#4f6348",
    text: "#252b22",
    accent: "#d5ddd0",
  },
  {
    id: "blue-blossom",
    name: "16. Blue Blossom",
    source: "WebsiteInvite",
    tagline: "Porcelain White & Floral Hydrangea",
    description: "Porcelain White & Floral Hydrangea",
    defaultFont: "playfair",
    bg: "#f0f6fc",
    surface: "#ffffff",
    primary: "#2d5d8f",
    text: "#193047",
    accent: "#bfd7ee",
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
