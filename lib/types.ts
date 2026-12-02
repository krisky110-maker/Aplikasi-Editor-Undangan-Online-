export interface GiftAccount {
  bank: string;
  number: string;
  owner: string;
}

export interface Invitation {
  themeId: string;
  fontId: string;
  coverPhoto: string;
  nickname: string;
  groomName: string;
  groomParents: string;
  brideName: string;
  brideParents: string;
  quote: string;
  akadDate: string; // YYYY-MM-DD
  akadTime: string; // HH:mm
  resepsiDate: string;
  resepsiTime: string;
  venue: string;
  address: string;
  mapsUrl: string;
  gallery: string[];
  music: string;
  gifts: GiftAccount[];
}

export interface Draft {
  id: string;
  name: string;
  data: Invitation;
  updatedAt: number;
}

export interface Wish {
  name: string;
  message: string;
  at: number;
}
