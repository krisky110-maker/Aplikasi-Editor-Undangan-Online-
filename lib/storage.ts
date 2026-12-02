import { Draft, Invitation, Wish } from "./types";

const DRAFT_KEY = "undangan:drafts";

export function loadDrafts(): Draft[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    const list = raw ? (JSON.parse(raw) as Draft[]) : [];
    return list.sort((a, b) => b.updatedAt - a.updatedAt);
  } catch {
    return [];
  }
}

function writeDrafts(list: Draft[]) {
  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(list));
  } catch {
    /* penyimpanan penuh / diblokir */
  }
}

export function saveDraft(id: string, data: Invitation): Draft[] {
  const list = loadDrafts().filter((d) => d.id !== id);
  list.unshift({ id, name: data.nickname || "Tanpa Judul", data, updatedAt: Date.now() });
  writeDrafts(list);
  return list;
}

export function deleteDraft(id: string): Draft[] {
  const list = loadDrafts().filter((d) => d.id !== id);
  writeDrafts(list);
  return list;
}

export function newId(): string {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
}

function wishKey(seed: string) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) | 0;
  return `undangan:wishes:${h}`;
}

export function loadWishes(seed: string): Wish[] {
  try {
    const raw = localStorage.getItem(wishKey(seed));
    return raw ? (JSON.parse(raw) as Wish[]) : [];
  } catch {
    return [];
  }
}

export function saveWishes(seed: string, wishes: Wish[]) {
  try {
    localStorage.setItem(wishKey(seed), JSON.stringify(wishes));
  } catch {
    /* abaikan */
  }
}
