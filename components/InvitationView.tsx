"use client";

import { useEffect, useRef, useState } from "react";
import {
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  CreditCard,
  Crown,
  Disc3,
  Film,
  Flower2,
  Gift,
  Heart,
  Image as ImageIcon,
  Leaf,
  MailOpen,
  MapPin,
  MessageSquareHeart,
  Music,
  Pause,
  Send,
  Snowflake,
  Sparkles,
  Ticket,
  Users,
  X,
  ZoomIn,
} from "lucide-react";
import { Invitation, Wish } from "@/lib/types";
import { getFont, getTheme, TemplateId } from "@/lib/themes";
import {
  copyText,
  formatDateID,
  getPlayableAudioUrl,
  mapsLink,
} from "@/lib/utils";
import { loadWishes, saveWishes } from "@/lib/storage";
import { resolveImageUrl } from "@/lib/codec";
import Countdown from "./Countdown";
import Reveal from "./Reveal";

interface Props {
  inv: Invitation;
  guest?: string;
  embedded?: boolean;
}

const DARK_TEMPLATES: readonly TemplateId[] = [
  "celestial-love",
  "crimson-heritage",
  "wayang",
  "premium-2",
];

const DOCK_TEMPLATES: readonly TemplateId[] = [
  "serein",
  "mildness",
  "snap-photo",
  "winter-blue",
  "royal-ivory",
  "romantic-botanical",
  "premium-2",
  "premium-3",
  "blue-blossom",
];

const FLORAL_TEMPLATES: readonly TemplateId[] = [
  "sakinah-blossom",
  "blue-blossom",
  "bloom-blue",
  "romantic-botanical",
  "mildness",
  "premium-3",
];

const GOLD_SPARKLE_TEMPLATES: readonly TemplateId[] = [
  "celestial-love",
  "royal-ivory",
  "premium-2",
  "crimson-heritage",
  "wayang",
  "elegant-light",
];

const PARTICLES_DATA = [
  { left: "6%", delay: "0s", dur: "9s", size: 11 },
  { left: "16%", delay: "2.2s", dur: "11s", size: 8 },
  { left: "27%", delay: "4.5s", dur: "10s", size: 12 },
  { left: "39%", delay: "1.1s", dur: "12.5s", size: 9 },
  { left: "51%", delay: "3.4s", dur: "9.5s", size: 11 },
  { left: "63%", delay: "5.2s", dur: "11.5s", size: 8 },
  { left: "74%", delay: "0.7s", dur: "10.5s", size: 12 },
  { left: "84%", delay: "2.9s", dur: "12s", size: 9 },
  { left: "92%", delay: "4.1s", dur: "9.8s", size: 10 },
];

/* Efek Partikel Melayang Otomatis Sesuai Tema */
function AmbientParticles({ id, color }: { id: TemplateId; color: string }) {
  const isFloral = FLORAL_TEMPLATES.includes(id);
  const isGold = GOLD_SPARKLE_TEMPLATES.includes(id);
  const isSnow = id === "winter-blue";

  return (
    <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
      {PARTICLES_DATA.map((p, idx) => (
        <span
          key={idx}
          className={
            isFloral || isSnow
              ? "inv-petal-particle"
              : isGold
                ? "inv-sparkle-particle"
                : "inv-bokeh-particle"
          }
          style={{
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.dur,
            width: isSnow ? p.size * 0.75 : p.size,
            height: isSnow ? p.size * 0.75 : p.size,
            color,
            background: isSnow
              ? "#ffffff"
              : isGold
                ? color
                : isFloral
                  ? color
                  : color,
          }}
        />
      ))}
    </div>
  );
}

/* Ornamen Vektor Buket Bunga Biru khusus template Blue Blossom */
function BlueBlossomCorner({
  position,
}: {
  position: "top-left" | "bottom-right";
}) {
  return (
    <svg
      width="138"
      height="138"
      viewBox="0 0 140 140"
      fill="none"
      className={`pointer-events-none absolute z-10 ${
        position === "top-left" ? "left-0 top-0" : "bottom-0 right-0 rotate-180"
      }`}
    >
      <path
        d="M12 72C24 52 46 44 66 50C50 64 32 72 12 72Z"
        fill="#8fb8de"
        fillOpacity="0.45"
      />
      <path
        d="M72 12C52 24 44 46 50 66C64 50 72 32 72 12Z"
        fill="#6fa0cf"
        fillOpacity="0.4"
      />
      <path
        d="M18 104C32 86 52 80 70 84C54 96 36 102 18 104Z"
        fill="#9ec3e6"
        fillOpacity="0.35"
      />
      <g transform="translate(28, 28)">
        <circle cx="0" cy="-12" r="10" fill="#4c82b8" fillOpacity="0.82" />
        <circle cx="12" cy="0" r="10" fill="#6b9ed1" fillOpacity="0.85" />
        <circle cx="0" cy="12" r="10" fill="#3a6ea5" fillOpacity="0.85" />
        <circle cx="-12" cy="0" r="10" fill="#89b6e3" fillOpacity="0.88" />
        <circle cx="0" cy="0" r="4.5" fill="#f7e39c" />
      </g>
      <g transform="translate(64, 22) scale(0.75)">
        <circle cx="0" cy="-11" r="9" fill="#7aaad9" fillOpacity="0.8" />
        <circle cx="11" cy="0" r="9" fill="#5287bd" fillOpacity="0.82" />
        <circle cx="0" cy="11" r="9" fill="#9bc2e8" fillOpacity="0.85" />
        <circle cx="-11" cy="0" r="9" fill="#3b6ea5" fillOpacity="0.78" />
        <circle cx="0" cy="0" r="4" fill="#fff5cc" />
      </g>
      <g transform="translate(24, 66) scale(0.72)">
        <circle cx="0" cy="-11" r="9" fill="#6b9ed1" fillOpacity="0.8" />
        <circle cx="11" cy="0" r="9" fill="#9bc2e8" fillOpacity="0.85" />
        <circle cx="0" cy="11" r="9" fill="#4c82b8" fillOpacity="0.8" />
        <circle cx="-11" cy="0" r="9" fill="#7aaad9" fillOpacity="0.8" />
        <circle cx="0" cy="0" r="4" fill="#fff5cc" />
      </g>
    </svg>
  );
}

function TemplateDivider({ id, color }: { id: TemplateId; color: string }) {
  if (id === "wayang") {
    return (
      <div className="my-5 flex items-center justify-center gap-3">
        <span
          className="h-[1px] w-12 opacity-40"
          style={{ background: color }}
        />
        <svg
          width="24"
          height="32"
          viewBox="0 0 24 32"
          fill="none"
          style={{ color }}
        >
          <path
            d="M12 1L22 18L18 28H6L2 18L12 1Z"
            stroke="currentColor"
            strokeWidth="1.4"
            fill="currentColor"
            fillOpacity="0.15"
          />
          <path
            d="M12 6V28M7 16H17M9 21H15"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>
        <span
          className="h-[1px] w-12 opacity-40"
          style={{ background: color }}
        />
      </div>
    );
  }

  if (id === "royal-ivory" || id === "premium-2") {
    return (
      <div
        className="my-4 flex items-center justify-center gap-3"
        style={{ color }}
      >
        <span
          className="h-[1px] w-14 opacity-45"
          style={{ background: color }}
        />
        <span
          className="h-2.5 w-2.5 rotate-45 border"
          style={{ borderColor: color }}
        />
        <span
          className="h-[1px] w-14 opacity-45"
          style={{ background: color }}
        />
      </div>
    );
  }

  if (id === "blue-blossom") {
    return (
      <div
        className="my-4 flex items-center justify-center gap-2.5"
        style={{ color }}
      >
        <span
          className="h-[1px] w-12 opacity-35"
          style={{ background: color }}
        />
        <Flower2 size={16} />
        <span
          className="h-[1px] w-12 opacity-35"
          style={{ background: color }}
        />
      </div>
    );
  }

  if (id === "winter-blue") {
    return (
      <div
        className="my-5 flex items-center justify-center gap-2.5"
        style={{ color }}
      >
        <span
          className="h-[1px] w-12 opacity-35"
          style={{ background: color }}
        />
        <Snowflake size={16} />
        <span
          className="h-[1px] w-12 opacity-35"
          style={{ background: color }}
        />
      </div>
    );
  }

  if (id === "celestial-love") {
    return (
      <div
        className="my-5 flex items-center justify-center gap-2"
        style={{ color }}
      >
        <span
          className="h-[1px] w-10 opacity-40"
          style={{ background: color }}
        />
        <Sparkles size={15} />
        <span
          className="h-[1px] w-10 opacity-40"
          style={{ background: color }}
        />
      </div>
    );
  }

  return (
    <div
      className="my-5 flex items-center justify-center gap-2"
      style={{ color }}
    >
      <span className="h-[1px] w-10 opacity-30" style={{ background: color }} />
      <Heart size={16} />
      <span className="h-[1px] w-10 opacity-30" style={{ background: color }} />
    </div>
  );
}

export default function InvitationView({
  inv,
  guest,
  embedded = false,
}: Props) {
  const theme = getTheme(inv.themeId);
  const font = getFont(inv.fontId);
  const id = theme.id;

  const [opened, setOpened] = useState(false);
  const [isOpening, setIsOpening] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [copied, setCopied] = useState<number | null>(null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [wName, setWName] = useState("");
  const [wMsg, setWMsg] = useState("");
  const audioRef = useRef<HTMLAudioElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const seed = [inv.nickname, inv.akadDate, inv.venue].join("-");
  const coverSrc = resolveImageUrl(inv.coverPhoto);
  const musicSrc = getPlayableAudioUrl(inv.music);
  const initials = inv.nickname
    .split("&")
    .map((s) => s.trim().charAt(0))
    .filter(Boolean)
    .slice(0, 2)
    .join(" & ");

  useEffect(() => {
    setWishes(loadWishes(seed));
  }, [seed]);

  useEffect(() => {
    if (guest && !wName) setWName(guest);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [guest]);

  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    if (!musicSrc) {
      a.pause();
      setPlaying(false);
    }
  }, [musicSrc]);

  const style = {
    "--bg": theme.bg,
    "--surface": theme.surface,
    "--primary": theme.primary,
    "--text": theme.text,
    "--accent": theme.accent,
    "--head": font.css,
    background: "var(--bg)",
    color: "var(--text)",
  } as React.CSSProperties;

  const head: React.CSSProperties = { fontFamily: "var(--head)" };
  const isDark = DARK_TEMPLATES.includes(id);

  function openInvitation() {
    if (isOpening || opened) return;
    const a = audioRef.current;
    if (a && musicSrc) {
      a.volume = 0.6;
      a.play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    }
    setIsOpening(true);
    setTimeout(() => {
      setOpened(true);
      setIsOpening(false);
    }, 620);
  }

  function toggleMusic() {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) {
      a.play()
        .then(() => setPlaying(true))
        .catch(() => undefined);
    } else {
      a.pause();
      setPlaying(false);
    }
  }

  async function handleCopy(num: string, idx: number) {
    const ok = await copyText(num);
    if (ok) {
      setCopied(idx);
      setTimeout(() => setCopied(null), 2000);
    }
  }

  function submitWish(e: React.FormEvent) {
    e.preventDefault();
    if (!wName.trim() || !wMsg.trim()) return;
    const next = [
      { name: wName.trim(), message: wMsg.trim(), at: Date.now() },
      ...wishes,
    ];
    setWishes(next);
    saveWishes(seed, next);
    setWMsg("");
  }

  function scrollToSection(secId: string) {
    const el = containerRef.current?.querySelector(`#${secId}`);
    el?.scrollIntoView({ behavior: "smooth" });
  }

  const coverHeight = embedded ? "h-[640px]" : "min-h-[100dvh]";
  const mapsAkad = mapsLink(inv.mapsUrl, inv.venue, inv.address);
  const galleryItems = inv.gallery.filter(Boolean);
  const giftItems = inv.gifts.filter((g) => g.number);

  const cardStyle: React.CSSProperties = {
    background: "var(--surface)",
    border: isDark ? "1.5px solid var(--primary)" : "1px solid var(--accent)",
  };

  /* Helper blok Amplop Digital */
  const renderGiftsBlock = () => {
    if (giftItems.length === 0) return null;
    return (
      <section id="sec-kado" className="px-6 py-8">
        <Reveal>
          <h3
            className={`text-2xl ${id === "serein" ? "text-left" : "text-center"}`}
            style={{ ...head, color: "var(--primary)" }}
          >
            {id === "wayang" ? "Tali Asih" : "Amplop Digital"}
          </h3>
          <p
            className={`mb-5 mt-2 text-xs opacity-75 ${id === "serein" ? "text-left" : "text-center"}`}
          >
            Doa restu Anda adalah hadiah terbaik. Namun jika ingin memberi tanda
            kasih, dapat melalui:
          </p>
          {giftItems.map((g, i) =>
            id === "royal-ivory" ||
            id === "celestial-love" ||
            id === "premium-2" ||
            id === "blue-blossom" ? (
              <div
                key={i}
                className="mb-4 rounded-3xl p-5 text-white shadow-lg transition-transform duration-300 hover:-translate-y-0.5"
                style={{
                  background:
                    id === "royal-ivory"
                      ? "linear-gradient(135deg, #2d2419 0%, #6e5430 60%, #9e7b47 100%)"
                      : id === "premium-2"
                        ? "linear-gradient(135deg, #0b0a09 0%, #241e16 55%, #8a6d3b 100%)"
                        : id === "blue-blossom"
                          ? "linear-gradient(135deg, #1b3d63 0%, #2d5d8f 55%, #5b93c9 100%)"
                          : "linear-gradient(135deg, #090d1a 0%, #1d2947 65%, #8a6d1f 100%)",
                  border:
                    id === "blue-blossom"
                      ? "1px solid rgba(255,255,255,0.35)"
                      : "1px solid rgba(214,180,117,0.45)",
                }}
              >
                <div className="flex items-center justify-between">
                  <CreditCard size={22} className="opacity-80" />
                  <span className="text-sm font-bold uppercase tracking-widest">
                    {g.bank}
                  </span>
                </div>
                <p className="mt-5 font-mono text-xl font-semibold tracking-widest">
                  {g.number}
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] uppercase opacity-70">
                      Atas Nama
                    </p>
                    <p className="text-xs font-semibold">{g.owner}</p>
                  </div>
                  <button
                    onClick={() => handleCopy(g.number, i)}
                    className="flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-semibold shadow-sm transition-transform active:scale-95"
                    style={{ color: "#192533" }}
                  >
                    {copied === i ? <Check size={14} /> : <Copy size={14} />}
                    {copied === i ? "Tersalin!" : "Salin"}
                  </button>
                </div>
              </div>
            ) : id === "timeless-snapshot" ? (
              <div
                key={i}
                className="mb-3 border-2 border-dashed bg-white p-4 text-left font-mono shadow-xs"
                style={{ borderColor: "var(--primary)" }}
              >
                <div className="flex items-center justify-between border-b border-dashed pb-2 text-xs">
                  <span className="font-bold">RECEIPT // {g.bank}</span>
                  <span>#{i + 1}</span>
                </div>
                <p className="mt-3 text-lg font-bold tracking-wider">
                  {g.number}
                </p>
                <p className="text-xs opacity-75">A/N: {g.owner}</p>
                <button
                  onClick={() => handleCopy(g.number, i)}
                  className="btn mt-3 w-full text-xs"
                  style={{ background: "var(--primary)", color: "#fff" }}
                >
                  {copied === i ? <Check size={14} /> : <Copy size={14} />}
                  {copied === i ? "COPIED TO CLIPBOARD" : "COPY ACCOUNT"}
                </button>
              </div>
            ) : (
              <div
                key={i}
                className={`mb-3 p-5 shadow-sm ${
                  id === "serein"
                    ? "rounded-none border-l-4 text-left"
                    : id === "mildness" || id === "premium-3"
                      ? "rounded-[32px] text-center"
                      : "rounded-2xl text-center"
                }`}
                style={
                  id === "serein"
                    ? {
                        background: "var(--surface)",
                        borderLeftColor: "var(--primary)",
                      }
                    : cardStyle
                }
              >
                <p
                  className="text-sm font-bold uppercase tracking-wider"
                  style={{ color: "var(--primary)" }}
                >
                  {g.bank}
                </p>
                <p className="mt-2 text-xl font-semibold tracking-wider">
                  {g.number}
                </p>
                <p className="mt-1 text-xs opacity-75">a.n. {g.owner}</p>
                <button
                  onClick={() => handleCopy(g.number, i)}
                  className={`btn mt-3 ${
                    id === "mildness" ||
                    id === "sakinah-blossom" ||
                    id === "premium-3"
                      ? "rounded-full px-6"
                      : ""
                  }`}
                  style={{
                    background: "var(--primary)",
                    color: isDark ? "#19120d" : "#fff",
                  }}
                >
                  {copied === i ? <Check size={16} /> : <Copy size={16} />}
                  {copied === i ? "Tersalin!" : "Salin Nomor"}
                </button>
              </div>
            ),
          )}
        </Reveal>
      </section>
    );
  };

  /* Helper blok Ucapan & Doa */
  const renderWishesBlock = () => (
    <section id="sec-ucapan" className="px-6 py-8">
      <Reveal>
        <h3
          className={`mb-4 text-2xl ${id === "serein" ? "text-left" : "text-center"}`}
          style={{ ...head, color: "var(--primary)" }}
        >
          {id === "wayang" ? "Atur Pambagya & Donga" : "Ucapan & Doa"}
        </h3>
        <form
          onSubmit={submitWish}
          className={`space-y-2 p-4 ${
            id === "serein"
              ? "rounded-none border-t-2"
              : id === "mildness" || id === "premium-3"
                ? "rounded-[32px]"
                : "rounded-2xl"
          }`}
          style={cardStyle}
        >
          <input
            value={wName}
            onChange={(e) => setWName(e.target.value)}
            placeholder="Nama Anda"
            className="input"
            maxLength={60}
          />
          <textarea
            value={wMsg}
            onChange={(e) => setWMsg(e.target.value)}
            placeholder="Tulis ucapan & doa..."
            rows={3}
            className="input"
            maxLength={400}
          />
          <button
            type="submit"
            className={`btn w-full ${
              id === "royal-ivory" ||
              id === "mildness" ||
              id === "sakinah-blossom" ||
              id === "premium-3" ||
              id === "blue-blossom"
                ? "rounded-full"
                : ""
            }`}
            style={{
              background: "var(--primary)",
              color: isDark ? "#19120d" : "#fff",
            }}
          >
            <Send size={16} /> Kirim Ucapan
          </button>
          <p className="text-center text-[10px] opacity-60">
            Ucapan tersimpan di perangkat ini saja.
          </p>
        </form>
        <div className="mt-4 max-h-80 space-y-3 overflow-y-auto">
          {wishes.map((w, i) => (
            <div
              key={i}
              className="flex items-start gap-3 rounded-2xl p-3.5 text-sm transition-all duration-300"
              style={cardStyle}
            >
              <div
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold"
                style={{
                  background: "var(--primary)",
                  color: isDark ? "#19120d" : "#fff",
                }}
              >
                {w.name.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-semibold">{w.name}</p>
                <p className="mt-1 whitespace-pre-wrap opacity-85">
                  {w.message}
                </p>
                <p className="mt-1 text-[10px] opacity-50">
                  {new Date(w.at).toLocaleString("id-ID")}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );

  /* Helper blok Galeri dengan Klik Zoom Lightbox */
  const renderGalleryBlock = () => {
    if (galleryItems.length === 0) return null;
    return (
      <section id="sec-galeri" className="px-6 py-8">
        <Reveal>
          <h3
            className={`mb-4 text-2xl ${id === "serein" ? "text-left" : "text-center"}`}
            style={{ ...head, color: "var(--primary)" }}
          >
            {id === "timeless-snapshot" ? "Film Roll & Memories" : "Galeri"}
          </h3>
          {id === "timeless-snapshot" ? (
            <div className="grid grid-cols-2 gap-3">
              {galleryItems.map((src, i) => (
                <button
                  type="button"
                  key={i}
                  onClick={() => setLightboxIdx(i)}
                  className={`group relative flex flex-col items-center justify-center border bg-white p-2 pb-4 shadow-md transition-transform duration-300 hover:scale-[1.03] ${
                    i % 3 === 0 ? "col-span-2" : ""
                  } ${i % 2 === 0 ? "-rotate-1" : "rotate-1"}`}
                  style={{ borderColor: "var(--accent)" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={resolveImageUrl(src)}
                    alt={`Galeri ${i + 1}`}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className={`w-full object-contain ${i % 3 === 0 ? "max-h-64" : "max-h-40"}`}
                  />
                  <span className="mt-2 font-mono text-[9px] opacity-55">
                    FRAME 0{i + 1}
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2.5">
              {galleryItems.map((src, i) => (
                <button
                  type="button"
                  key={i}
                  onClick={() => setLightboxIdx(i)}
                  className={`group relative flex items-center justify-center overflow-hidden shadow-sm transition-transform duration-300 hover:scale-[1.02] ${
                    id === "sakinah-blossom" ||
                    id === "bloom-blue" ||
                    id === "blue-blossom"
                      ? "rounded-t-full rounded-b-2xl"
                      : id === "mildness" || id === "premium-3"
                        ? "rounded-tl-[28px] rounded-br-[28px]"
                        : id === "royal-ivory" || id === "premium-2"
                          ? "rounded-2xl p-1.5"
                          : "rounded-xl"
                  } ${i % 3 === 0 ? "col-span-2" : ""}`}
                  style={
                    id === "royal-ivory"
                      ? {
                          background: "#fff",
                          border: "1px solid var(--primary)",
                        }
                      : id === "premium-2"
                        ? {
                            background: "#1a1816",
                            border: "1px solid rgba(214,180,117,0.45)",
                          }
                        : cardStyle
                  }
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={resolveImageUrl(src)}
                    alt={`Galeri ${i + 1}`}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className={`w-full object-contain transition-transform duration-500 group-hover:scale-105 ${
                      id === "royal-ivory" || id === "premium-2"
                        ? "rounded-xl"
                        : ""
                    } ${i % 3 === 0 ? "max-h-64" : "max-h-40"}`}
                  />
                  <span className="absolute bottom-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-black/45 text-white opacity-0 backdrop-blur-xs transition-opacity group-hover:opacity-100">
                    <ZoomIn size={13} />
                  </span>
                </button>
              ))}
            </div>
          )}
        </Reveal>
      </section>
    );
  };

  return (
    <div
      ref={containerRef}
      style={style}
      className="relative mx-auto w-full max-w-[430px] overflow-x-hidden"
    >
      {/* Keyframes Animasi Terintegrasi */}
      <style>{`
        @keyframes invKenBurns {
          0% { transform: scale(1); }
          100% { transform: scale(1.08); }
        }
        @keyframes invPetalFall {
          0% {
            transform: translateY(-15px) translateX(0px) rotate(0deg);
            opacity: 0;
          }
          15% { opacity: 0.72; }
          50% { transform: translateY(310px) translateX(18px) rotate(180deg); }
          85% { opacity: 0.55; }
          100% {
            transform: translateY(660px) translateX(-14px) rotate(360deg);
            opacity: 0;
          }
        }
        @keyframes invSparkleFloat {
          0%, 100% {
            transform: translateY(0px) scale(0.7);
            opacity: 0.15;
          }
          50% {
            transform: translateY(-28px) scale(1.25);
            opacity: 0.85;
          }
        }
        @keyframes invBokehDrift {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
            opacity: 0.18;
          }
          50% {
            transform: translateY(-24px) translateX(12px);
            opacity: 0.45;
          }
        }
        @keyframes invShimmerSweep {
          0% { transform: translateX(-140%) skewX(-20deg); }
          55%, 100% { transform: translateX(260%) skewX(-20deg); }
        }
        @keyframes invCurtainTop {
          0% { transform: translateY(0%); opacity: 1; }
          100% { transform: translateY(-102%); opacity: 0.9; }
        }
        @keyframes invCurtainBottom {
          0% { transform: translateY(0%); opacity: 1; }
          100% { transform: translateY(102%); opacity: 0.9; }
        }
        @keyframes invContentEnter {
          0% { opacity: 0; transform: scale(0.97) translateY(14px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes invPulseRing {
          0% { transform: scale(1); opacity: 0.65; }
          100% { transform: scale(1.65); opacity: 0; }
        }
        .inv-ken-burns {
          animation: invKenBurns 14s ease-in-out infinite alternate;
        }
        .inv-petal-particle {
          position: absolute;
          top: -20px;
          border-radius: 75% 0 75% 0;
          opacity: 0;
          animation: invPetalFall linear infinite;
        }
        .inv-sparkle-particle {
          position: absolute;
          top: 25%;
          border-radius: 9999px;
          box-shadow: 0 0 8px currentColor;
          animation: invSparkleFloat ease-in-out infinite;
        }
        .inv-sparkle-particle:nth-child(even) {
          top: 62%;
        }
        .inv-sparkle-particle:nth-child(3n) {
          top: 42%;
        }
        .inv-bokeh-particle {
          position: absolute;
          top: 35%;
          border-radius: 9999px;
          filter: blur(2px);
          animation: invBokehDrift ease-in-out infinite;
        }
        .inv-shimmer-btn {
          position: relative;
          overflow: hidden;
        }
        .inv-shimmer-btn::after {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 45%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.35),
            transparent
          );
          animation: invShimmerSweep 3.4s ease-in-out infinite;
        }
        .inv-curtain-top {
          animation: invCurtainTop 0.65s cubic-bezier(0.77, 0, 0.175, 1) forwards;
        }
        .inv-curtain-bottom {
          animation: invCurtainBottom 0.65s cubic-bezier(0.77, 0, 0.175, 1) forwards;
        }
        .inv-content-enter {
          animation: invContentEnter 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .inv-pulse-ring {
          animation: invPulseRing 1.8s cubic-bezier(0.24, 0, 0.38, 1) infinite;
        }
      `}</style>

      {musicSrc && (
        <audio ref={audioRef} src={musicSrc} loop preload="metadata" />
      )}

      {/* Efek Partikel Melayang Berkelanjutan */}
      <AmbientParticles id={id} color={theme.primary} />

      {/* Efek Tirai Pembuka Saat Tombol Buka Undangan Diklik */}
      {isOpening && (
        <div className="pointer-events-none absolute inset-0 z-50 overflow-hidden">
          <div
            className="inv-curtain-top absolute inset-x-0 top-0 h-1/2 border-b"
            style={{
              background: "var(--bg)",
              borderColor: "var(--primary)",
            }}
          />
          <div
            className="inv-curtain-bottom absolute inset-x-0 bottom-0 h-1/2 border-t"
            style={{
              background: "var(--bg)",
              borderColor: "var(--primary)",
            }}
          />
        </div>
      )}

      {/* ================= 16 VARIASI COVER DEPAN ================= */}
      {!opened ? (
        <div
          className={`transition-all duration-500 ${
            isOpening ? "scale-95 opacity-0" : "scale-100 opacity-100"
          }`}
        >
          {/* 1. SAKINAH BLOSSOM */}
          {id === "sakinah-blossom" && (
            <section
              className={`relative flex ${coverHeight} flex-col items-center justify-between px-6 py-9 text-center`}
            >
              <div
                className="pointer-events-none absolute inset-3 rounded-t-[180px] rounded-b-3xl border-2"
                style={{ borderColor: "var(--accent)" }}
              />
              <div className="relative z-10 mt-2">
                <p className="text-xs tracking-widest opacity-75">
                  بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم
                </p>
                <p
                  className="mt-1 text-[10px] uppercase tracking-[0.3em]"
                  style={{ color: "var(--primary)" }}
                >
                  Walimatul Ursy
                </p>
              </div>

              <div className="relative z-10 my-2">
                <div
                  className="mx-auto h-52 w-44 overflow-hidden rounded-t-full border-4 shadow-md"
                  style={{
                    borderColor: "var(--primary)",
                    background: "var(--surface)",
                  }}
                >
                  {coverSrc && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={coverSrc}
                      alt="Cover"
                      referrerPolicy="no-referrer"
                      className="inv-ken-burns h-full w-full object-cover"
                    />
                  )}
                </div>
                <h1
                  className="mt-4 text-3xl"
                  style={{ ...head, color: "var(--primary)" }}
                >
                  {inv.nickname}
                </h1>
                <p className="mt-1 text-xs opacity-75">
                  {formatDateID(inv.akadDate)}
                </p>
              </div>

              <div className="relative z-10 w-full">
                <p className="text-[11px] opacity-75">
                  Kepada Yth. Bapak/Ibu/Saudara/i:
                </p>
                <p className="mt-0.5 text-base font-bold" style={head}>
                  {guest || "Tamu Undangan"}
                </p>
                <button
                  onClick={openInvitation}
                  className="btn inv-shimmer-btn mt-4 rounded-full px-6"
                  style={{ background: "var(--primary)", color: "#fff" }}
                >
                  <MailOpen size={16} /> Buka Undangan
                </button>
              </div>
            </section>
          )}

          {/* 2. CELESTIAL LOVE */}
          {id === "celestial-love" && (
            <section
              className={`relative flex ${coverHeight} flex-col items-center justify-between px-6 py-10 text-center`}
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-40"
                style={{
                  backgroundImage:
                    "radial-gradient(#d4af37 1px, transparent 1px), radial-gradient(#ffffff 1px, transparent 1px)",
                  backgroundSize: "38px 38px",
                  backgroundPosition: "0 0, 19px 19px",
                }}
              />
              <div
                className="pointer-events-none absolute inset-4 rounded-3xl border"
                style={{ borderColor: "rgba(212,175,55,0.45)" }}
              />

              <div className="relative z-10">
                <Sparkles
                  className="mx-auto mb-2 animate-pulse"
                  size={20}
                  style={{ color: "var(--primary)" }}
                />
                <p
                  className="text-[10px] uppercase tracking-[0.4em]"
                  style={{ color: "var(--primary)" }}
                >
                  Written In The Stars
                </p>
              </div>

              <div className="relative z-10">
                <div
                  className="mx-auto h-48 w-48 overflow-hidden rounded-full border-2 p-1.5 shadow-2xl"
                  style={{ borderColor: "var(--primary)" }}
                >
                  {coverSrc && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={coverSrc}
                      alt="Cover"
                      referrerPolicy="no-referrer"
                      className="inv-ken-burns h-full w-full rounded-full object-cover"
                    />
                  )}
                </div>
                <h1
                  className="mt-5 text-4xl"
                  style={{ ...head, color: "var(--primary)" }}
                >
                  {inv.nickname}
                </h1>
                <p className="mt-1 text-xs tracking-widest opacity-80">
                  {formatDateID(inv.akadDate)}
                </p>
              </div>

              <div className="relative z-10">
                <p className="text-xs opacity-70">Special Invitation For</p>
                <p className="mt-1 text-lg font-semibold" style={head}>
                  {guest || "Tamu Undangan"}
                </p>
                <button
                  onClick={openInvitation}
                  className="btn inv-shimmer-btn mt-4"
                  style={{ background: "var(--primary)", color: "#0b1120" }}
                >
                  <MailOpen size={16} /> Buka Undangan
                </button>
              </div>
            </section>
          )}

          {/* 3. CRIMSON HERITAGE */}
          {id === "crimson-heritage" && (
            <section
              className={`relative flex ${coverHeight} flex-col items-center justify-end overflow-hidden text-center`}
            >
              {coverSrc && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={coverSrc}
                  alt="Cover"
                  referrerPolicy="no-referrer"
                  className="inv-ken-burns absolute inset-0 h-full w-full object-cover opacity-55"
                />
              )}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, #2b0910 22%, rgba(43,9,16,0.45) 75%)",
                }}
              />
              <div
                className="pointer-events-none absolute inset-3 border-2"
                style={{ borderColor: "var(--primary)" }}
              />
              <div
                className="pointer-events-none absolute inset-5 border"
                style={{ borderColor: "rgba(223,169,85,0.5)" }}
              />

              <div className="relative z-10 w-full px-8 pb-11 text-white">
                <p
                  className="text-[10px] uppercase tracking-[0.4em]"
                  style={{ color: "var(--primary)" }}
                >
                  The Royal Heritage Wedding
                </p>
                <h1
                  className="mt-3 text-4xl"
                  style={{ ...head, color: "var(--primary)" }}
                >
                  {inv.nickname}
                </h1>
                <p className="mt-2 text-xs tracking-wider opacity-90">
                  {formatDateID(inv.akadDate)}
                </p>
                <div
                  className="mx-auto my-5 h-[1px] w-24"
                  style={{ background: "var(--primary)" }}
                />
                <p className="text-xs opacity-80">
                  Kepada Yth. Bapak/Ibu/Saudara/i:
                </p>
                <p className="mt-1 text-lg font-semibold" style={head}>
                  {guest || "Tamu Undangan"}
                </p>
                <button
                  onClick={openInvitation}
                  className="btn inv-shimmer-btn mt-5"
                  style={{ background: "var(--primary)", color: "#2b0910" }}
                >
                  <MailOpen size={16} /> Buka Undangan
                </button>
              </div>
            </section>
          )}

          {/* 4. SEREIN */}
          {id === "serein" && (
            <section
              className={`relative flex ${coverHeight} flex-col items-center justify-end overflow-hidden text-center`}
            >
              {coverSrc && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={coverSrc}
                  alt="Cover"
                  referrerPolicy="no-referrer"
                  className="inv-ken-burns absolute inset-0 h-full w-full object-cover"
                />
              )}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(35,28,22,0.92) 15%, rgba(35,28,22,0.22) 75%)",
                }}
              />
              <div className="relative z-10 w-full px-6 pb-10 text-white">
                <p className="text-xs uppercase tracking-[0.35em] opacity-90">
                  The Wedding Of
                </p>
                <h1 className="mt-2 text-4xl" style={head}>
                  {inv.nickname}
                </h1>
                <p className="mt-1 text-xs opacity-90">
                  {formatDateID(inv.akadDate)}
                </p>
                <div className="mx-auto mt-4 max-w-[270px] rounded-xl border border-white/25 bg-black/25 px-3 py-2 backdrop-blur-sm">
                  <Countdown date={inv.akadDate} time={inv.akadTime} />
                </div>
                <div className="mt-5">
                  <p className="text-xs opacity-80">Kepada Yth:</p>
                  <p className="mt-0.5 text-lg font-semibold" style={head}>
                    {guest || "Tamu Undangan"}
                  </p>
                </div>
                <button
                  onClick={openInvitation}
                  className="btn inv-shimmer-btn mt-4"
                  style={{ background: "var(--primary)", color: "#fff" }}
                >
                  <MailOpen size={16} /> Buka Undangan
                </button>
              </div>
            </section>
          )}

          {/* 5. TIMELESS SNAPSHOT */}
          {id === "timeless-snapshot" && (
            <section
              className={`relative flex ${coverHeight} flex-col items-center justify-between px-6 py-8 text-center`}
            >
              <div
                className="flex w-full items-center justify-between border-b pb-2 font-mono text-[10px] uppercase tracking-widest opacity-70"
                style={{ borderColor: "var(--accent)" }}
              >
                <span>NO. 01 — ARCHIVE</span>
                <span>{inv.akadDate}</span>
              </div>

              <div
                className="-rotate-2 border bg-white p-3 pb-7 shadow-xl transition-transform duration-500 hover:rotate-0"
                style={{ borderColor: "var(--accent)" }}
              >
                <div className="h-56 w-52 overflow-hidden bg-gray-100">
                  {coverSrc && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={coverSrc}
                      alt="Cover"
                      referrerPolicy="no-referrer"
                      className="inv-ken-burns h-full w-full object-cover"
                    />
                  )}
                </div>
                <p className="mt-3 text-2xl" style={head}>
                  {inv.nickname}
                </p>
              </div>

              <div>
                <p className="text-[11px] uppercase tracking-widest opacity-70">
                  Kepada Yth.
                </p>
                <p className="mt-1 text-lg font-bold" style={head}>
                  {guest || "Tamu Undangan"}
                </p>
                <button
                  onClick={openInvitation}
                  className="btn inv-shimmer-btn mt-4"
                  style={{ background: "var(--primary)", color: "#fff" }}
                >
                  <MailOpen size={16} /> Buka Undangan
                </button>
              </div>
            </section>
          )}

          {/* 6. MILDNESS */}
          {id === "mildness" && (
            <section
              className={`relative flex ${coverHeight} flex-col justify-between text-center`}
            >
              <div className="relative h-[54%] w-full overflow-hidden rounded-b-[45%]">
                {coverSrc && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={coverSrc}
                    alt="Cover"
                    referrerPolicy="no-referrer"
                    className="inv-ken-burns h-full w-full object-cover"
                  />
                )}
                <div className="absolute inset-0 bg-black/15" />
              </div>
              <div className="flex flex-1 flex-col items-center justify-center px-6 pb-8">
                <p
                  className="text-[10px] uppercase tracking-[0.35em]"
                  style={{ color: "var(--primary)" }}
                >
                  The Wedding Celebration
                </p>
                <h1
                  className="mt-2 text-3xl"
                  style={{ ...head, color: "var(--primary)" }}
                >
                  {inv.nickname}
                </h1>
                <p className="mt-1 text-xs opacity-75">
                  {formatDateID(inv.akadDate)}
                </p>
                <p className="mt-4 text-xs opacity-75">
                  Kepada Yth. {guest || "Tamu Undangan"}
                </p>
                <button
                  onClick={openInvitation}
                  className="btn inv-shimmer-btn mt-4 rounded-full px-6"
                  style={{ background: "var(--primary)", color: "#fff" }}
                >
                  <MailOpen size={16} /> Buka Undangan
                </button>
              </div>
            </section>
          )}

          {/* 7. SNAP PHOTO */}
          {id === "snap-photo" && (
            <section
              className={`relative flex ${coverHeight} flex-col justify-between overflow-hidden p-4`}
            >
              {coverSrc && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={coverSrc}
                  alt="Cover"
                  referrerPolicy="no-referrer"
                  className="inv-ken-burns absolute inset-0 h-full w-full object-cover"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/60" />
              <div className="relative z-10 pt-4 text-center text-white">
                <p className="text-[10px] font-semibold uppercase tracking-[0.4em]">
                  Wedding Issue
                </p>
                <h1
                  className="mt-1 text-4xl font-bold tracking-tight"
                  style={head}
                >
                  {inv.nickname}
                </h1>
              </div>

              <div
                className="relative z-10 rounded-3xl bg-white/95 p-5 text-center shadow-2xl backdrop-blur"
                style={{ color: "var(--text)" }}
              >
                <p className="text-xs font-medium opacity-70">
                  {formatDateID(inv.akadDate)}
                </p>
                <p className="mt-2 text-xs opacity-75">
                  Kepada Yth. Bapak/Ibu/Saudara/i:
                </p>
                <p className="mt-0.5 text-lg font-bold" style={head}>
                  {guest || "Tamu Undangan"}
                </p>
                <button
                  onClick={openInvitation}
                  className="btn inv-shimmer-btn mt-4 w-full"
                  style={{ background: "var(--primary)", color: "#fff" }}
                >
                  <MailOpen size={16} /> Buka Undangan
                </button>
              </div>
            </section>
          )}

          {/* 8. ELEGANT LIGHT */}
          {id === "elegant-light" && (
            <section
              className={`relative flex ${coverHeight} flex-col items-center justify-between px-7 py-10 text-center`}
            >
              <div
                className="pointer-events-none absolute inset-4 rounded-t-full border"
                style={{ borderColor: "var(--primary)" }}
              />

              <div className="relative z-10 mt-4">
                <div
                  className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border text-sm font-semibold"
                  style={{
                    borderColor: "var(--primary)",
                    color: "var(--primary)",
                    ...head,
                  }}
                >
                  {initials || "W"}
                </div>
                <p className="mt-3 text-[10px] uppercase tracking-[0.35em] opacity-70">
                  The Wedding Of
                </p>
              </div>

              <div className="relative z-10">
                <h1
                  className="text-4xl"
                  style={{ ...head, color: "var(--primary)" }}
                >
                  {inv.nickname}
                </h1>
                <p className="mt-2 text-xs tracking-widest opacity-75">
                  {formatDateID(inv.akadDate)}
                </p>
                {coverSrc && (
                  <div
                    className="mx-auto mt-5 h-44 w-36 overflow-hidden rounded-t-full border p-1"
                    style={{ borderColor: "var(--primary)" }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={coverSrc}
                      alt="Cover"
                      referrerPolicy="no-referrer"
                      className="inv-ken-burns h-full w-full rounded-t-full object-cover"
                    />
                  </div>
                )}
              </div>

              <div className="relative z-10">
                <p className="text-xs opacity-70">Kepada Yth:</p>
                <p className="mt-0.5 text-base font-semibold" style={head}>
                  {guest || "Tamu Undangan"}
                </p>
                <button
                  onClick={openInvitation}
                  className="btn inv-shimmer-btn mt-4"
                  style={{ background: "var(--primary)", color: "#fff" }}
                >
                  <MailOpen size={16} /> Buka Undangan
                </button>
              </div>
            </section>
          )}

          {/* 9. BLOOM BLUE */}
          {id === "bloom-blue" && (
            <section
              className={`relative flex ${coverHeight} flex-col items-center justify-between px-6 py-9 text-center`}
            >
              <div
                className="pointer-events-none absolute inset-3 rounded-3xl border-2 border-dashed"
                style={{ borderColor: "var(--accent)" }}
              />

              <div className="relative z-10">
                <p
                  className="text-[10px] uppercase tracking-[0.35em]"
                  style={{ color: "var(--primary)" }}
                >
                  You Are Invited
                </p>
                <h1
                  className="mt-2 text-3xl"
                  style={{ ...head, color: "var(--primary)" }}
                >
                  {inv.nickname}
                </h1>
              </div>

              <div className="relative z-10">
                <div
                  className="mx-auto h-56 w-44 overflow-hidden rounded-[50%] border-4 bg-white p-1.5 shadow-md"
                  style={{ borderColor: "var(--accent)" }}
                >
                  {coverSrc && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={coverSrc}
                      alt="Cover"
                      referrerPolicy="no-referrer"
                      className="inv-ken-burns h-full w-full rounded-[50%] object-cover"
                    />
                  )}
                </div>
                <p
                  className="mt-3 text-xs font-medium"
                  style={{ color: "var(--primary)" }}
                >
                  {formatDateID(inv.akadDate)}
                </p>
              </div>

              <div className="relative z-10">
                <p className="text-xs opacity-75">
                  Kepada Yth. Bapak/Ibu/Saudara/i:
                </p>
                <p className="mt-0.5 text-lg font-semibold" style={head}>
                  {guest || "Tamu Undangan"}
                </p>
                <button
                  onClick={openInvitation}
                  className="btn inv-shimmer-btn mt-4 rounded-full px-6"
                  style={{ background: "var(--primary)", color: "#fff" }}
                >
                  <MailOpen size={16} /> Buka Undangan
                </button>
              </div>
            </section>
          )}

          {/* 10. WAYANG */}
          {id === "wayang" && (
            <section
              className={`relative flex ${coverHeight} flex-col items-center justify-between px-6 py-9 text-center`}
            >
              <div
                className="pointer-events-none absolute inset-3 rounded-2xl border-2"
                style={{ borderColor: "var(--primary)" }}
              />

              <div className="relative z-10 flex flex-col items-center">
                <svg
                  width="54"
                  height="72"
                  viewBox="0 0 54 72"
                  fill="none"
                  style={{ color: "var(--primary)" }}
                >
                  <path
                    d="M27 2L50 42L41 68H13L4 42L27 2Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="currentColor"
                    fillOpacity="0.18"
                  />
                  <path
                    d="M27 12V68M14 38H40M18 50H36M21 26H33"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                </svg>
                <p
                  className="mt-2 text-[10px] uppercase tracking-[0.35em]"
                  style={{ color: "var(--primary)" }}
                >
                  Pawiwahan Ageng
                </p>
              </div>

              <div className="relative z-10">
                <h1
                  className="text-4xl"
                  style={{ ...head, color: "var(--primary)" }}
                >
                  {inv.nickname}
                </h1>
                <p className="mt-2 text-xs opacity-85">
                  {formatDateID(inv.akadDate)}
                </p>
              </div>

              <div className="relative z-10">
                <p className="text-xs opacity-75">
                  Katur Dhumateng Bapak/Ibu/Saudara/i:
                </p>
                <p className="mt-1 text-lg font-semibold" style={head}>
                  {guest || "Tamu Undangan"}
                </p>
                <button
                  onClick={openInvitation}
                  className="btn inv-shimmer-btn mt-4"
                  style={{ background: "var(--primary)", color: "#19120d" }}
                >
                  <MailOpen size={16} /> Buka Undangan
                </button>
              </div>
            </section>
          )}

          {/* 11. WINTER BLUE */}
          {id === "winter-blue" && (
            <section
              className={`relative flex ${coverHeight} flex-col items-center justify-between px-6 py-9 text-center`}
              style={{
                background:
                  "linear-gradient(165deg, #dcebf7 0%, #f4f9fd 48%, #cfe2f3 100%)",
              }}
            >
              <div
                className="pointer-events-none absolute inset-3.5 rounded-3xl border"
                style={{ borderColor: "rgba(30, 78, 121, 0.25)" }}
              />

              <div className="relative z-10 flex flex-col items-center">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/80 shadow-xs"
                  style={{ color: "var(--primary)" }}
                >
                  <Snowflake size={20} />
                </div>
                <p
                  className="mt-2.5 text-[10px] font-semibold uppercase tracking-[0.35em]"
                  style={{ color: "var(--primary)" }}
                >
                  The Wedding Of
                </p>
              </div>

              <div className="relative z-10 my-2">
                <div
                  className="mx-auto h-52 w-48 overflow-hidden rounded-3xl border-4 bg-white p-1 shadow-lg"
                  style={{ borderColor: "#ffffff" }}
                >
                  {coverSrc && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={coverSrc}
                      alt="Cover"
                      referrerPolicy="no-referrer"
                      className="inv-ken-burns h-full w-full rounded-2xl object-cover"
                    />
                  )}
                </div>
                <h1
                  className="mt-4 text-3xl font-bold"
                  style={{ ...head, color: "var(--primary)" }}
                >
                  {inv.nickname}
                </h1>
                <p className="mt-1 text-xs font-medium opacity-75">
                  {formatDateID(inv.akadDate)}
                </p>
              </div>

              <div className="relative z-10 w-full rounded-2xl border border-white/80 bg-white/75 px-4 py-4 shadow-sm backdrop-blur-sm">
                <p className="text-[11px] opacity-75">
                  Kepada Yth. Bapak/Ibu/Saudara/i:
                </p>
                <p
                  className="mt-0.5 text-base font-bold"
                  style={{ ...head, color: "var(--primary)" }}
                >
                  {guest || "Tamu Undangan"}
                </p>
                <button
                  onClick={openInvitation}
                  className="btn inv-shimmer-btn mt-3 w-full rounded-xl"
                  style={{ background: "var(--primary)", color: "#fff" }}
                >
                  <MailOpen size={16} /> Buka Undangan
                </button>
              </div>
            </section>
          )}

          {/* 12. ROYAL IVORY */}
          {id === "royal-ivory" && (
            <section
              id="cover"
              className={`relative flex ${coverHeight} flex-col items-center justify-between overflow-hidden px-6 py-9 text-center`}
              style={{
                background:
                  "radial-gradient(circle at top, #fffdf9 0%, #f3eadc 55%, #e3d3b8 100%)",
              }}
            >
              {coverSrc && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={coverSrc}
                  alt="Cover"
                  referrerPolicy="no-referrer"
                  className="inv-ken-burns absolute inset-0 h-full w-full object-cover"
                />
              )}
              <div
                className="absolute inset-0"
                style={{
                  background: coverSrc
                    ? "linear-gradient(180deg, rgba(28,20,12,0.48) 0%, rgba(28,20,12,0.18) 42%, rgba(25,18,11,0.88) 100%)"
                    : "none",
                }}
              />
              <div
                className="pointer-events-none absolute inset-3.5 rounded-t-[180px] rounded-b-3xl border"
                style={{
                  borderColor: coverSrc
                    ? "rgba(245, 224, 183, 0.65)"
                    : "var(--primary)",
                }}
              />
              <div
                className="pointer-events-none absolute inset-5 rounded-t-[172px] rounded-b-2xl border"
                style={{
                  borderColor: coverSrc
                    ? "rgba(245, 224, 183, 0.28)"
                    : "var(--accent)",
                }}
              />

              <div
                className="relative z-10 mt-3 flex flex-col items-center"
                style={{ color: coverSrc ? "#fdf6e9" : "var(--primary)" }}
              >
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-full border text-xs font-semibold tracking-widest backdrop-blur-xs"
                  style={{
                    borderColor: coverSrc ? "#f5e0b7" : "var(--primary)",
                    background: coverSrc
                      ? "rgba(255,255,255,0.12)"
                      : "rgba(255,255,255,0.8)",
                    ...head,
                  }}
                >
                  {initials || "W"}
                </div>
                <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.42em]">
                  The Wedding Of
                </p>
              </div>

              <div className="relative z-10 w-full">
                <h1
                  className="text-4xl drop-shadow-sm"
                  style={{
                    ...head,
                    color: coverSrc ? "#fffaf0" : "var(--primary)",
                  }}
                >
                  {inv.nickname}
                </h1>
                <div
                  className="mt-2 flex items-center justify-center gap-2.5"
                  style={{ color: coverSrc ? "#f5e0b7" : "var(--primary)" }}
                >
                  <span className="h-[1px] w-8 bg-current opacity-60" />
                  <p className="text-xs font-medium tracking-wider">
                    {formatDateID(inv.akadDate)}
                  </p>
                  <span className="h-[1px] w-8 bg-current opacity-60" />
                </div>

                <div
                  className="mt-6 rounded-3xl border px-5 py-4 shadow-xl backdrop-blur-md"
                  style={{
                    background: "rgba(255, 253, 249, 0.9)",
                    borderColor: "var(--accent)",
                    color: "var(--text)",
                  }}
                >
                  <p className="text-[11px] opacity-75">
                    Kepada Yth. Bapak/Ibu/Saudara/i:
                  </p>
                  <p
                    className="mt-0.5 text-lg font-bold"
                    style={{ ...head, color: "var(--primary)" }}
                  >
                    {guest || "Tamu Undangan"}
                  </p>
                  <button
                    onClick={openInvitation}
                    className="btn inv-shimmer-btn mt-3.5 w-full rounded-full shadow-md"
                    style={{ background: "var(--primary)", color: "#fff" }}
                  >
                    <MailOpen size={16} /> Buka Undangan
                  </button>
                </div>
              </div>
            </section>
          )}

          {/* 13. ROMANTIC BOTANICAL */}
          {id === "romantic-botanical" && (
            <section
              className={`relative flex ${coverHeight} flex-col items-center justify-between px-6 py-9 text-center`}
            >
              <div
                className="pointer-events-none absolute inset-3.5 rounded-t-[150px] rounded-b-3xl border-2"
                style={{ borderColor: "var(--accent)" }}
              />
              <div className="relative z-10 mt-2 flex flex-col items-center">
                <Leaf size={20} style={{ color: "var(--primary)" }} />
                <p
                  className="mt-2 text-[10px] font-semibold uppercase tracking-[0.35em]"
                  style={{ color: "var(--primary)" }}
                >
                  The Wedding Celebration
                </p>
              </div>

              <div className="relative z-10 my-2">
                <div
                  className="mx-auto h-52 w-44 overflow-hidden rounded-t-full border-4 bg-white p-1 shadow-md"
                  style={{ borderColor: "var(--accent)" }}
                >
                  {coverSrc && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={coverSrc}
                      alt="Cover"
                      referrerPolicy="no-referrer"
                      className="inv-ken-burns h-full w-full rounded-t-full object-cover"
                    />
                  )}
                </div>
                <h1
                  className="mt-4 text-3xl"
                  style={{ ...head, color: "var(--primary)" }}
                >
                  {inv.nickname}
                </h1>
                <p className="mt-1 text-xs opacity-75">
                  {formatDateID(inv.akadDate)}
                </p>
              </div>

              <div
                className="relative z-10 w-full rounded-2xl border bg-white/85 px-4 py-4 shadow-xs"
                style={{ borderColor: "var(--accent)" }}
              >
                <p className="text-[11px] opacity-75">
                  Kepada Yth. Bapak/Ibu/Saudara/i:
                </p>
                <p className="mt-0.5 text-base font-bold" style={head}>
                  {guest || "Tamu Undangan"}
                </p>
                <button
                  onClick={openInvitation}
                  className="btn inv-shimmer-btn mt-3 w-full rounded-full"
                  style={{ background: "var(--primary)", color: "#fff" }}
                >
                  <MailOpen size={16} /> Buka Undangan
                </button>
              </div>
            </section>
          )}

          {/* 14. PREMIUM-2 */}
          {id === "premium-2" && (
            <section
              id="cover"
              className={`relative flex ${coverHeight} flex-col items-center justify-between overflow-hidden px-6 py-10 text-center`}
            >
              {coverSrc && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={coverSrc}
                  alt="Cover"
                  referrerPolicy="no-referrer"
                  className="inv-ken-burns absolute inset-0 h-full w-full object-cover opacity-55"
                />
              )}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(14,13,12,0.72) 0%, rgba(14,13,12,0.32) 45%, #11100f 96%)",
                }}
              />
              <div
                className="pointer-events-none absolute inset-4 border"
                style={{ borderColor: "rgba(214, 180, 117, 0.38)" }}
              />

              <div className="relative z-10 flex flex-col items-center">
                <Crown size={18} style={{ color: "var(--primary)" }} />
                <p
                  className="mt-2 text-[10px] font-semibold uppercase tracking-[0.45em]"
                  style={{ color: "var(--primary)" }}
                >
                  The Wedding Of
                </p>
              </div>

              <div className="relative z-10 w-full">
                <h1
                  className="text-4xl tracking-wide"
                  style={{ ...head, color: "var(--primary)" }}
                >
                  {inv.nickname}
                </h1>
                <p className="mt-2 text-xs tracking-[0.25em] opacity-80">
                  {formatDateID(inv.akadDate)}
                </p>

                <div
                  className="mt-7 rounded-2xl border px-5 py-5 backdrop-blur-md"
                  style={{
                    background: "rgba(22, 20, 18, 0.85)",
                    borderColor: "rgba(214, 180, 117, 0.45)",
                  }}
                >
                  <p className="text-[11px] uppercase tracking-widest opacity-65">
                    Dear Mr./Mrs./Ms.
                  </p>
                  <p className="mt-1 text-lg font-semibold" style={head}>
                    {guest || "Tamu Undangan"}
                  </p>
                  <button
                    onClick={openInvitation}
                    className="btn inv-shimmer-btn mt-4 w-full rounded-full font-semibold"
                    style={{ background: "var(--primary)", color: "#11100f" }}
                  >
                    <MailOpen size={16} /> Buka Undangan
                  </button>
                </div>
              </div>
            </section>
          )}

          {/* 15. PREMIUM-3 */}
          {id === "premium-3" && (
            <section
              className={`relative flex ${coverHeight} flex-col items-center justify-between px-6 py-8 text-center`}
            >
              <div className="relative mt-2 w-full">
                <div
                  className="mx-auto h-64 w-52 overflow-hidden rounded-t-[130px] rounded-b-3xl border-4 bg-white shadow-md"
                  style={{ borderColor: "#ffffff" }}
                >
                  {coverSrc && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={coverSrc}
                      alt="Cover"
                      referrerPolicy="no-referrer"
                      className="inv-ken-burns h-full w-full object-cover"
                    />
                  )}
                </div>
                <div
                  className="mx-auto -mt-6 flex h-12 w-12 items-center justify-center rounded-full border-2 bg-white text-xs font-bold shadow-md"
                  style={{
                    borderColor: "var(--primary)",
                    color: "var(--primary)",
                    ...head,
                  }}
                >
                  {initials || "W"}
                </div>
              </div>

              <div className="my-2">
                <p
                  className="text-[10px] font-semibold uppercase tracking-[0.35em]"
                  style={{ color: "var(--primary)" }}
                >
                  Save The Date
                </p>
                <h1
                  className="mt-1 text-3xl font-bold"
                  style={{ ...head, color: "var(--primary)" }}
                >
                  {inv.nickname}
                </h1>
                <p className="mt-1 text-xs opacity-75">
                  {formatDateID(inv.akadDate)}
                </p>
              </div>

              <div
                className="w-full rounded-3xl border bg-white px-5 py-4 shadow-xs"
                style={{ borderColor: "var(--accent)" }}
              >
                <p className="text-[11px] opacity-70">
                  Kepada Yth. Bapak/Ibu/Saudara/i:
                </p>
                <p className="mt-0.5 text-base font-bold" style={head}>
                  {guest || "Tamu Undangan"}
                </p>
                <button
                  onClick={openInvitation}
                  className="btn inv-shimmer-btn mt-3 w-full rounded-full"
                  style={{ background: "var(--primary)", color: "#fff" }}
                >
                  <MailOpen size={16} /> Buka Undangan
                </button>
              </div>
            </section>
          )}

          {/* 16. BLUE BLOSSOM */}
          {id === "blue-blossom" && (
            <section
              className={`relative flex ${coverHeight} flex-col items-center justify-between overflow-hidden px-6 py-9 text-center`}
              style={{
                background:
                  "linear-gradient(180deg, #e5eff9 0%, #f8fbff 52%, #e5eff9 100%)",
              }}
            >
              <BlueBlossomCorner position="top-left" />
              <BlueBlossomCorner position="bottom-right" />

              <div
                className="pointer-events-none absolute inset-4 rounded-t-[170px] rounded-b-3xl border"
                style={{ borderColor: "rgba(45, 93, 143, 0.28)" }}
              />

              <div className="relative z-10 mt-3">
                <p
                  className="text-[10px] font-semibold uppercase tracking-[0.38em]"
                  style={{ color: "var(--primary)" }}
                >
                  The Wedding Of
                </p>
              </div>

              <div className="relative z-10 my-2">
                <div
                  className="mx-auto h-52 w-44 overflow-hidden rounded-[50%] border-4 bg-white p-1.5 shadow-md"
                  style={{ borderColor: "var(--accent)" }}
                >
                  {coverSrc && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={coverSrc}
                      alt="Cover"
                      referrerPolicy="no-referrer"
                      className="inv-ken-burns h-full w-full rounded-[50%] object-cover"
                    />
                  )}
                </div>
                <h1
                  className="mt-4 text-3xl font-bold"
                  style={{ ...head, color: "var(--primary)" }}
                >
                  {inv.nickname}
                </h1>
                <p
                  className="mt-1 text-xs font-medium"
                  style={{ color: "var(--primary)" }}
                >
                  {formatDateID(inv.akadDate)}
                </p>
              </div>

              <div
                className="relative z-10 w-full rounded-3xl border bg-white/90 px-5 py-4 shadow-md backdrop-blur-xs"
                style={{ borderColor: "var(--accent)" }}
              >
                <p className="text-[11px] opacity-75">
                  Kepada Yth. Bapak/Ibu/Saudara/i:
                </p>
                <p
                  className="mt-0.5 text-base font-bold"
                  style={{ ...head, color: "var(--primary)" }}
                >
                  {guest || "Tamu Undangan"}
                </p>
                <button
                  onClick={openInvitation}
                  className="btn inv-shimmer-btn mt-3 w-full rounded-full shadow-xs"
                  style={{ background: "var(--primary)", color: "#fff" }}
                >
                  <MailOpen size={16} /> Buka Undangan
                </button>
              </div>
            </section>
          )}
        </div>
      ) : (
        /* ================= 16 ARSITEKTUR ISI UNDANGAN BERBEDA ================= */
        <div className="inv-content-enter relative pb-24">
          {id === "crimson-heritage" && (
            <div
              className="pointer-events-none absolute inset-2.5 border-2"
              style={{ borderColor: "var(--primary)" }}
            />
          )}

          {/* Tombol Musik dengan Efek Piringan Berputar & Gelombang Suara */}
          {musicSrc && (
            <button
              onClick={toggleMusic}
              aria-label="Putar/jeda musik"
              className={`${embedded ? "sticky float-right mr-4 mt-4" : "fixed bottom-20 right-5"} z-40 flex h-11 w-11 items-center justify-center rounded-full shadow-lg transition-transform active:scale-90`}
              style={{
                background: "var(--primary)",
                color: isDark ? "#19120d" : "#fff",
              }}
            >
              {playing && (
                <span
                  className="inv-pulse-ring pointer-events-none absolute inset-0 rounded-full"
                  style={{ background: "var(--primary)" }}
                />
              )}
              {playing ? (
                <Disc3
                  size={19}
                  className="animate-spin"
                  style={{ animationDuration: "4s" }}
                />
              ) : (
                <Music size={17} />
              )}
            </button>
          )}

          {/* LAYOUT 1: SAKINAH BLOSSOM */}
          {id === "sakinah-blossom" && (
            <>
              <section className="px-6 pb-6 pt-11 text-center">
                <p className="text-sm font-medium opacity-80">
                  بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم
                </p>
                <p className="mt-1 text-xs opacity-75">
                  Assalamu’alaikum Warahmatullahi Wabarakatuh
                </p>
                {coverSrc && (
                  <div
                    className="mx-auto mt-6 h-64 w-52 overflow-hidden rounded-t-full border-4 p-1 shadow-md"
                    style={{ borderColor: "var(--primary)" }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={coverSrc}
                      alt={inv.nickname}
                      referrerPolicy="no-referrer"
                      className="inv-ken-burns h-full w-full rounded-t-full object-cover"
                    />
                  </div>
                )}
                <h2
                  className="mt-5 text-4xl"
                  style={{ ...head, color: "var(--primary)" }}
                >
                  {inv.nickname}
                </h2>
                {inv.quote && (
                  <div
                    className="mt-5 rounded-t-[60px] rounded-b-3xl border bg-white p-5 text-xs italic leading-relaxed"
                    style={{ borderColor: "var(--accent)" }}
                  >
                    “{inv.quote}”
                  </div>
                )}
              </section>

              <section id="sec-mempelai" className="px-5 py-6 text-center">
                <Reveal>
                  <h3
                    className="mb-5 text-2xl"
                    style={{ ...head, color: "var(--primary)" }}
                  >
                    Mempelai
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div
                      className="rounded-t-full rounded-b-3xl border bg-white px-3 pb-6 pt-10 shadow-xs"
                      style={{ borderColor: "var(--primary)" }}
                    >
                      <p
                        className="text-[10px] font-semibold uppercase tracking-widest"
                        style={{ color: "var(--primary)" }}
                      >
                        Putra
                      </p>
                      <p className="mt-2 text-lg font-bold" style={head}>
                        {inv.groomName}
                      </p>
                      <p className="mt-2 text-[11px] leading-relaxed opacity-75">
                        {inv.groomParents}
                      </p>
                    </div>
                    <div
                      className="rounded-t-full rounded-b-3xl border bg-white px-3 pb-6 pt-10 shadow-xs"
                      style={{ borderColor: "var(--primary)" }}
                    >
                      <p
                        className="text-[10px] font-semibold uppercase tracking-widest"
                        style={{ color: "var(--primary)" }}
                      >
                        Putri
                      </p>
                      <p className="mt-2 text-lg font-bold" style={head}>
                        {inv.brideName}
                      </p>
                      <p className="mt-2 text-[11px] leading-relaxed opacity-75">
                        {inv.brideParents}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </section>

              <section id="sec-acara" className="px-6 py-6 text-center">
                <Reveal>
                  <div
                    className="rounded-3xl border-2 bg-white p-6 shadow-sm"
                    style={{ borderColor: "var(--accent)" }}
                  >
                    <p
                      className="text-[10px] font-semibold uppercase tracking-[0.3em]"
                      style={{ color: "var(--primary)" }}
                    >
                      Walimatul Ursy
                    </p>
                    <div className="mt-4 space-y-4">
                      <div>
                        <p
                          className="text-xl"
                          style={{ ...head, color: "var(--primary)" }}
                        >
                          Akad Nikah
                        </p>
                        <p className="mt-1 text-xs font-semibold">
                          {formatDateID(inv.akadDate)} • {inv.akadTime} WIB
                        </p>
                      </div>
                      <div
                        className="mx-auto h-[1px] w-24"
                        style={{ background: "var(--accent)" }}
                      />
                      <div>
                        <p
                          className="text-xl"
                          style={{ ...head, color: "var(--primary)" }}
                        >
                          Resepsi
                        </p>
                        <p className="mt-1 text-xs font-semibold">
                          {formatDateID(inv.resepsiDate)} • {inv.resepsiTime}{" "}
                          WIB
                        </p>
                      </div>
                    </div>
                    <div
                      className="mt-5 rounded-2xl p-3"
                      style={{ background: "var(--bg)" }}
                    >
                      <p className="text-sm font-bold">{inv.venue}</p>
                      <p className="mt-1 text-xs opacity-75">{inv.address}</p>
                    </div>
                    <a
                      href={mapsAkad}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn mt-4 rounded-full px-6"
                      style={{ background: "var(--primary)", color: "#fff" }}
                    >
                      <MapPin size={16} /> Penunjuk Lokasi
                    </a>
                  </div>
                </Reveal>
              </section>

              <section className="px-6 py-4">
                <div
                  className="rounded-full border bg-white px-4 py-3"
                  style={{ borderColor: "var(--accent)" }}
                >
                  <Countdown date={inv.akadDate} time={inv.akadTime} />
                </div>
              </section>

              {renderGalleryBlock()}
              {renderGiftsBlock()}
              {renderWishesBlock()}
            </>
          )}

          {/* LAYOUT 2: CELESTIAL LOVE */}
          {id === "celestial-love" && (
            <>
              <section className="px-6 pb-6 pt-12 text-center">
                <Sparkles
                  className="mx-auto mb-2 animate-pulse"
                  size={20}
                  style={{ color: "var(--primary)" }}
                />
                <p
                  className="text-[10px] uppercase tracking-[0.4em]"
                  style={{ color: "var(--primary)" }}
                >
                  Written In The Stars
                </p>
                <h2
                  className="mt-2 text-4xl"
                  style={{ ...head, color: "var(--primary)" }}
                >
                  {inv.nickname}
                </h2>
                {coverSrc && (
                  <div
                    className="mx-auto mt-6 h-56 w-56 overflow-hidden rounded-full p-2"
                    style={{
                      border: "1px dashed var(--primary)",
                      boxShadow: "0 0 35px rgba(212,175,55,0.2)",
                    }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={coverSrc}
                      alt={inv.nickname}
                      referrerPolicy="no-referrer"
                      className="inv-ken-burns h-full w-full rounded-full object-cover"
                    />
                  </div>
                )}
                <div
                  className="mt-7 rounded-2xl border p-4"
                  style={{
                    background: "var(--surface)",
                    borderColor: "rgba(212,175,55,0.4)",
                  }}
                >
                  <Countdown date={inv.akadDate} time={inv.akadTime} />
                </div>
              </section>

              <section id="sec-mempelai" className="px-6 py-6 text-center">
                <Reveal>
                  <div className="flex flex-col items-center">
                    <div
                      className="w-full rounded-2xl border p-5"
                      style={cardStyle}
                    >
                      <p
                        className="text-[10px] uppercase tracking-[0.3em]"
                        style={{ color: "var(--primary)" }}
                      >
                        The Groom
                      </p>
                      <p className="mt-1 text-2xl" style={head}>
                        {inv.groomName}
                      </p>
                      <p className="mt-1 text-xs opacity-75">
                        {inv.groomParents}
                      </p>
                    </div>
                    <div
                      className="h-8 w-[1px]"
                      style={{ background: "var(--primary)" }}
                    />
                    <Sparkles size={14} style={{ color: "var(--primary)" }} />
                    <div
                      className="h-8 w-[1px]"
                      style={{ background: "var(--primary)" }}
                    />
                    <div
                      className="w-full rounded-2xl border p-5"
                      style={cardStyle}
                    >
                      <p
                        className="text-[10px] uppercase tracking-[0.3em]"
                        style={{ color: "var(--primary)" }}
                      >
                        The Bride
                      </p>
                      <p className="mt-1 text-2xl" style={head}>
                        {inv.brideName}
                      </p>
                      <p className="mt-1 text-xs opacity-75">
                        {inv.brideParents}
                      </p>
                    </div>
                  </div>
                  {inv.quote && (
                    <p className="mt-6 text-xs italic leading-relaxed opacity-80">
                      “{inv.quote}”
                    </p>
                  )}
                </Reveal>
              </section>

              <section id="sec-acara" className="space-y-4 px-6 py-6">
                <Reveal>
                  <h3
                    className="text-center text-2xl"
                    style={{ ...head, color: "var(--primary)" }}
                  >
                    Starlit Schedule
                  </h3>
                  {[
                    {
                      title: "Akad Nikah",
                      date: inv.akadDate,
                      time: inv.akadTime,
                    },
                    {
                      title: "Resepsi",
                      date: inv.resepsiDate,
                      time: inv.resepsiTime,
                    },
                  ].map((ev) => (
                    <div
                      key={ev.title}
                      className="mt-4 rounded-r-2xl border-l-4 p-5 text-left"
                      style={{
                        background: "var(--surface)",
                        borderLeftColor: "var(--primary)",
                      }}
                    >
                      <p
                        className="text-xl"
                        style={{ ...head, color: "var(--primary)" }}
                      >
                        {ev.title}
                      </p>
                      <p className="mt-2 text-xs opacity-90">
                        {formatDateID(ev.date)} • {ev.time} WIB
                      </p>
                      <p className="mt-2 text-sm font-semibold">{inv.venue}</p>
                      <p className="text-xs opacity-70">{inv.address}</p>
                      <a
                        href={mapsAkad}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn mt-4"
                        style={{
                          background: "var(--primary)",
                          color: "#0b1120",
                        }}
                      >
                        <MapPin size={15} /> Google Maps
                      </a>
                    </div>
                  ))}
                </Reveal>
              </section>

              {renderGalleryBlock()}
              {renderGiftsBlock()}
              {renderWishesBlock()}
            </>
          )}

          {/* LAYOUT 3: CRIMSON HERITAGE */}
          {id === "crimson-heritage" && (
            <>
              <section className="px-7 pb-6 pt-12 text-center">
                <p
                  className="text-[10px] uppercase tracking-[0.4em]"
                  style={{ color: "var(--primary)" }}
                >
                  The Royal Heritage
                </p>
                <h2
                  className="mt-2 text-4xl"
                  style={{ ...head, color: "var(--primary)" }}
                >
                  {inv.nickname}
                </h2>
                {coverSrc && (
                  <div
                    className="mt-5 overflow-hidden border-2 p-1"
                    style={{ borderColor: "var(--primary)" }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={coverSrc}
                      alt={inv.nickname}
                      referrerPolicy="no-referrer"
                      className="inv-ken-burns h-56 w-full object-cover"
                    />
                  </div>
                )}
                {inv.quote && (
                  <p className="mt-5 text-xs italic leading-relaxed opacity-85">
                    “{inv.quote}”
                  </p>
                )}
              </section>

              <section id="sec-mempelai" className="px-7 py-6 text-center">
                <Reveal>
                  <div
                    className="border-y-2 py-6"
                    style={{ borderColor: "var(--primary)" }}
                  >
                    <p
                      className="text-[10px] uppercase tracking-[0.3em]"
                      style={{ color: "var(--primary)" }}
                    >
                      Mempelai Pria
                    </p>
                    <p className="mt-1 text-2xl" style={head}>
                      {inv.groomName}
                    </p>
                    <p className="mt-1 text-xs opacity-75">
                      {inv.groomParents}
                    </p>

                    <p
                      className="my-4 text-xl"
                      style={{ ...head, color: "var(--primary)" }}
                    >
                      — & —
                    </p>

                    <p
                      className="text-[10px] uppercase tracking-[0.3em]"
                      style={{ color: "var(--primary)" }}
                    >
                      Mempelai Wanita
                    </p>
                    <p className="mt-1 text-2xl" style={head}>
                      {inv.brideName}
                    </p>
                    <p className="mt-1 text-xs opacity-75">
                      {inv.brideParents}
                    </p>
                  </div>
                </Reveal>
              </section>

              <section id="sec-acara" className="px-7 py-6 text-center">
                <Reveal>
                  <h3
                    className="mb-4 text-2xl"
                    style={{ ...head, color: "var(--primary)" }}
                  >
                    Titah & Rangkaian Acara
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      {
                        title: "Akad Nikah",
                        date: inv.akadDate,
                        time: inv.akadTime,
                      },
                      {
                        title: "Resepsi",
                        date: inv.resepsiDate,
                        time: inv.resepsiTime,
                      },
                    ].map((ev) => (
                      <div
                        key={ev.title}
                        className="border p-4"
                        style={{
                          background: "var(--surface)",
                          borderColor: "var(--primary)",
                        }}
                      >
                        <p
                          className="text-lg font-bold"
                          style={{ ...head, color: "var(--primary)" }}
                        >
                          {ev.title}
                        </p>
                        <p className="mt-2 text-xs">{formatDateID(ev.date)}</p>
                        <p className="mt-1 text-xs font-semibold">
                          {ev.time} WIB
                        </p>
                      </div>
                    ))}
                  </div>
                  <div
                    className="mt-3 border p-4"
                    style={{
                      background: "var(--surface)",
                      borderColor: "var(--primary)",
                    }}
                  >
                    <p className="text-sm font-bold">{inv.venue}</p>
                    <p className="mt-1 text-xs opacity-80">{inv.address}</p>
                    <a
                      href={mapsAkad}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn mt-4"
                      style={{ background: "var(--primary)", color: "#2b0910" }}
                    >
                      <MapPin size={15} /> Peta Lokasi
                    </a>
                  </div>
                </Reveal>
              </section>

              <section className="px-7 py-4">
                <div
                  className="border p-4"
                  style={{
                    background: "var(--surface)",
                    borderColor: "var(--primary)",
                  }}
                >
                  <Countdown date={inv.akadDate} time={inv.akadTime} />
                </div>
              </section>

              {renderGalleryBlock()}
              {renderGiftsBlock()}
              {renderWishesBlock()}
            </>
          )}

          {/* LAYOUT 4: SEREIN */}
          {id === "serein" && (
            <>
              <section className="px-6 pb-6 pt-12 text-left">
                <p
                  className="text-[10px] font-semibold uppercase tracking-[0.35em]"
                  style={{ color: "var(--primary)" }}
                >
                  EDITION // {inv.akadDate}
                </p>
                <h2 className="mt-2 text-5xl leading-none" style={head}>
                  {inv.nickname}
                </h2>
                {coverSrc && (
                  <div className="mt-6 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={coverSrc}
                      alt={inv.nickname}
                      referrerPolicy="no-referrer"
                      className="inv-ken-burns h-72 w-full object-cover"
                    />
                  </div>
                )}
                {inv.quote && (
                  <blockquote
                    className="mt-6 border-l-2 pl-4 text-xs italic leading-relaxed opacity-85"
                    style={{ borderColor: "var(--primary)" }}
                  >
                    “{inv.quote}”
                  </blockquote>
                )}
              </section>

              <section id="sec-mempelai" className="px-6 py-6 text-left">
                <Reveal>
                  <p
                    className="border-b pb-2 text-[10px] font-bold uppercase tracking-[0.3em]"
                    style={{
                      borderColor: "var(--accent)",
                      color: "var(--primary)",
                    }}
                  >
                    01 — The Couple
                  </p>
                  <div className="mt-5 space-y-6">
                    <div>
                      <p className="text-3xl" style={head}>
                        {inv.groomName}
                      </p>
                      <p className="mt-1 text-xs opacity-75">
                        {inv.groomParents}
                      </p>
                    </div>
                    <div>
                      <p className="text-3xl" style={head}>
                        {inv.brideName}
                      </p>
                      <p className="mt-1 text-xs opacity-75">
                        {inv.brideParents}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </section>

              <section id="sec-acara" className="px-6 py-6 text-left">
                <Reveal>
                  <p
                    className="border-b pb-2 text-[10px] font-bold uppercase tracking-[0.3em]"
                    style={{
                      borderColor: "var(--accent)",
                      color: "var(--primary)",
                    }}
                  >
                    02 — Itinerary
                  </p>
                  <div
                    className="mt-4 divide-y border-b"
                    style={{ borderColor: "var(--accent)" }}
                  >
                    {[
                      {
                        title: "Akad Nikah",
                        date: inv.akadDate,
                        time: inv.akadTime,
                      },
                      {
                        title: "Resepsi",
                        date: inv.resepsiDate,
                        time: inv.resepsiTime,
                      },
                    ].map((ev) => (
                      <div
                        key={ev.title}
                        className="flex items-baseline justify-between py-4"
                      >
                        <div>
                          <p className="text-xl" style={head}>
                            {ev.title}
                          </p>
                          <p className="text-xs opacity-75">
                            {formatDateID(ev.date)}
                          </p>
                        </div>
                        <p
                          className="text-sm font-bold"
                          style={{ color: "var(--primary)" }}
                        >
                          {ev.time} WIB
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4">
                    <p className="text-sm font-bold">{inv.venue}</p>
                    <p className="mt-1 text-xs opacity-75">{inv.address}</p>
                    <a
                      href={mapsAkad}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn mt-4 rounded-none px-6"
                      style={{ background: "var(--primary)", color: "#fff" }}
                    >
                      <MapPin size={15} /> Open Directions
                    </a>
                  </div>
                </Reveal>
              </section>

              <section className="px-6 py-4">
                <div
                  className="border p-4"
                  style={{
                    background: "var(--surface)",
                    borderColor: "var(--accent)",
                  }}
                >
                  <Countdown date={inv.akadDate} time={inv.akadTime} />
                </div>
              </section>

              {renderGalleryBlock()}
              {renderGiftsBlock()}
              {renderWishesBlock()}
            </>
          )}

          {/* LAYOUT 5: TIMELESS SNAPSHOT */}
          {id === "timeless-snapshot" && (
            <>
              <section className="px-6 pb-6 pt-10 text-center">
                <div
                  className="flex items-center justify-between border-y py-2 font-mono text-[10px] uppercase tracking-widest"
                  style={{ borderColor: "var(--accent)" }}
                >
                  <span className="flex items-center gap-1">
                    <Film size={12} /> 35MM ARCHIVE
                  </span>
                  <span>{inv.akadDate}</span>
                </div>
                <h2 className="mt-5 text-4xl" style={head}>
                  {inv.nickname}
                </h2>
                {coverSrc && (
                  <div className="mx-auto mt-5 w-60 -rotate-1 border bg-white p-3 pb-7 shadow-lg">
                    <div className="overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={coverSrc}
                        alt={inv.nickname}
                        referrerPolicy="no-referrer"
                        className="inv-ken-burns h-60 w-full object-cover"
                      />
                    </div>
                    <p className="mt-2 font-mono text-[10px] opacity-60">
                      SHOT #00 — THE BEGINNING
                    </p>
                  </div>
                )}
              </section>

              {renderGalleryBlock()}

              <section id="sec-mempelai" className="px-6 py-6">
                <Reveal>
                  <div className="grid grid-cols-2 gap-3 font-mono">
                    <div className="border-2 bg-white p-4 text-left shadow-xs">
                      <span className="bg-black px-2 py-0.5 text-[9px] text-white">
                        GROOM // 01
                      </span>
                      <p
                        className="mt-3 font-sans text-lg font-bold"
                        style={head}
                      >
                        {inv.groomName}
                      </p>
                      <p className="mt-1 font-sans text-[11px] opacity-75">
                        {inv.groomParents}
                      </p>
                    </div>
                    <div className="border-2 bg-white p-4 text-left shadow-xs">
                      <span className="bg-black px-2 py-0.5 text-[9px] text-white">
                        BRIDE // 02
                      </span>
                      <p
                        className="mt-3 font-sans text-lg font-bold"
                        style={head}
                      >
                        {inv.brideName}
                      </p>
                      <p className="mt-1 font-sans text-[11px] opacity-75">
                        {inv.brideParents}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </section>

              <section id="sec-acara" className="px-6 py-6">
                <Reveal>
                  {[
                    {
                      title: "AKAD NIKAH",
                      date: inv.akadDate,
                      time: inv.akadTime,
                    },
                    {
                      title: "RESEPSI",
                      date: inv.resepsiDate,
                      time: inv.resepsiTime,
                    },
                  ].map((ev) => (
                    <div
                      key={ev.title}
                      className="mb-4 overflow-hidden rounded-2xl border-2 bg-white shadow-sm"
                      style={{ borderColor: "var(--primary)" }}
                    >
                      <div
                        className="flex items-center justify-between px-4 py-2 font-mono text-xs text-white"
                        style={{ background: "var(--primary)" }}
                      >
                        <span className="flex items-center gap-1.5">
                          <Ticket size={14} /> ADMIT ONE
                        </span>
                        <span>{ev.time} WIB</span>
                      </div>
                      <div className="p-4 text-left">
                        <p className="text-2xl font-bold" style={head}>
                          {ev.title}
                        </p>
                        <p className="mt-1 font-mono text-xs opacity-75">
                          {formatDateID(ev.date)}
                        </p>
                        <div className="my-3 border-t-2 border-dashed border-gray-300" />
                        <p className="text-sm font-semibold">{inv.venue}</p>
                        <p className="text-xs opacity-70">{inv.address}</p>
                        <a
                          href={mapsAkad}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn mt-3 w-full font-mono text-xs"
                          style={{
                            background: "var(--primary)",
                            color: "#fff",
                          }}
                        >
                          <MapPin size={14} /> VIEW LOCATION MAP
                        </a>
                      </div>
                    </div>
                  ))}
                </Reveal>
              </section>

              <section className="px-6 py-4">
                <div className="border-2 bg-white p-4 font-mono">
                  <Countdown date={inv.akadDate} time={inv.akadTime} />
                </div>
              </section>

              {renderGiftsBlock()}
              {renderWishesBlock()}
            </>
          )}

          {/* LAYOUT 6: MILDNESS */}
          {id === "mildness" && (
            <>
              <section className="px-6 pb-6 pt-12 text-center">
                <p
                  className="text-[10px] uppercase tracking-[0.35em]"
                  style={{ color: "var(--primary)" }}
                >
                  Organic & Serene
                </p>
                <h2
                  className="mt-2 text-4xl"
                  style={{ ...head, color: "var(--primary)" }}
                >
                  {inv.nickname}
                </h2>
                {coverSrc && (
                  <div className="mx-auto mt-6 h-64 w-56 overflow-hidden rounded-tl-[85px] rounded-br-[85px] shadow-md">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={coverSrc}
                      alt={inv.nickname}
                      referrerPolicy="no-referrer"
                      className="inv-ken-burns h-full w-full object-cover"
                    />
                  </div>
                )}
                {inv.quote && (
                  <p className="mt-6 text-xs italic leading-relaxed opacity-80">
                    “{inv.quote}”
                  </p>
                )}
              </section>

              <section id="sec-mempelai" className="space-y-4 py-6">
                <Reveal>
                  <div
                    className="mr-8 rounded-r-full border bg-white py-5 pl-6 pr-8 text-left shadow-xs"
                    style={{ borderColor: "var(--accent)" }}
                  >
                    <p
                      className="text-[10px] font-bold uppercase tracking-widest"
                      style={{ color: "var(--primary)" }}
                    >
                      The Groom
                    </p>
                    <p className="mt-1 text-2xl" style={head}>
                      {inv.groomName}
                    </p>
                    <p className="mt-1 text-xs opacity-75">
                      {inv.groomParents}
                    </p>
                  </div>

                  <div
                    className="ml-8 mt-4 rounded-l-full border bg-white py-5 pl-8 pr-6 text-right shadow-xs"
                    style={{ borderColor: "var(--accent)" }}
                  >
                    <p
                      className="text-[10px] font-bold uppercase tracking-widest"
                      style={{ color: "var(--primary)" }}
                    >
                      The Bride
                    </p>
                    <p className="mt-1 text-2xl" style={head}>
                      {inv.brideName}
                    </p>
                    <p className="mt-1 text-xs opacity-75">
                      {inv.brideParents}
                    </p>
                  </div>
                </Reveal>
              </section>

              <section
                id="sec-acara"
                className="space-y-4 px-6 py-6 text-center"
              >
                <Reveal>
                  {[
                    {
                      title: "Akad Nikah",
                      date: inv.akadDate,
                      time: inv.akadTime,
                    },
                    {
                      title: "Resepsi",
                      date: inv.resepsiDate,
                      time: inv.resepsiTime,
                    },
                  ].map((ev) => (
                    <div
                      key={ev.title}
                      className="mt-4 rounded-[38px] border bg-white p-6 shadow-xs"
                      style={{ borderColor: "var(--accent)" }}
                    >
                      <p
                        className="text-2xl"
                        style={{ ...head, color: "var(--primary)" }}
                      >
                        {ev.title}
                      </p>
                      <p className="mt-2 text-xs font-medium">
                        {formatDateID(ev.date)} • {ev.time} WIB
                      </p>
                      <p className="mt-3 text-sm font-semibold">{inv.venue}</p>
                      <p className="text-xs opacity-75">{inv.address}</p>
                      <a
                        href={mapsAkad}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn mt-4 rounded-full px-6"
                        style={{ background: "var(--primary)", color: "#fff" }}
                      >
                        <MapPin size={15} /> Lokasi Acara
                      </a>
                    </div>
                  ))}
                </Reveal>
              </section>

              <section className="px-6 py-4">
                <div
                  className="rounded-full border bg-white p-4"
                  style={{ borderColor: "var(--accent)" }}
                >
                  <Countdown date={inv.akadDate} time={inv.akadTime} />
                </div>
              </section>

              {renderGalleryBlock()}
              {renderGiftsBlock()}
              {renderWishesBlock()}
            </>
          )}

          {/* LAYOUT 7: SNAP PHOTO */}
          {id === "snap-photo" && (
            <>
              <section className="pb-6">
                <div className="relative h-80 w-full overflow-hidden">
                  {coverSrc && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={coverSrc}
                      alt={inv.nickname}
                      referrerPolicy="no-referrer"
                      className="inv-ken-burns h-full w-full object-cover"
                    />
                  )}
                  <div className="absolute inset-0 bg-black/35" />
                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <span className="bg-white px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-black">
                      VOL. 01
                    </span>
                    <h2 className="mt-2 text-4xl font-bold" style={head}>
                      {inv.nickname}
                    </h2>
                  </div>
                </div>
              </section>

              <section id="sec-mempelai" className="px-6 py-6 text-left">
                <Reveal>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="border-t-2 border-black pt-3">
                      <span className="text-2xl font-black opacity-20">01</span>
                      <p className="mt-1 text-lg font-bold" style={head}>
                        {inv.groomName}
                      </p>
                      <p className="mt-1 text-[11px] opacity-75">
                        {inv.groomParents}
                      </p>
                    </div>
                    <div className="border-t-2 border-black pt-3">
                      <span className="text-2xl font-black opacity-20">02</span>
                      <p className="mt-1 text-lg font-bold" style={head}>
                        {inv.brideName}
                      </p>
                      <p className="mt-1 text-[11px] opacity-75">
                        {inv.brideParents}
                      </p>
                    </div>
                  </div>
                  {inv.quote && (
                    <p className="mt-6 bg-white p-4 text-xs italic leading-relaxed shadow-xs">
                      “{inv.quote}”
                    </p>
                  )}
                </Reveal>
              </section>

              {renderGalleryBlock()}

              <section id="sec-acara" className="px-6 py-6">
                <Reveal>
                  <div className="overflow-hidden rounded-3xl shadow-md">
                    <div className="bg-white p-6 text-left">
                      <p className="text-[10px] font-bold uppercase tracking-widest opacity-60">
                        SESSION I
                      </p>
                      <p className="text-2xl font-bold" style={head}>
                        Akad Nikah
                      </p>
                      <p className="mt-1 text-xs">
                        {formatDateID(inv.akadDate)} • {inv.akadTime} WIB
                      </p>
                    </div>
                    <div
                      className="p-6 text-left text-white"
                      style={{ background: "var(--primary)" }}
                    >
                      <p className="text-[10px] font-bold uppercase tracking-widest opacity-75">
                        SESSION II
                      </p>
                      <p className="text-2xl font-bold" style={head}>
                        Resepsi
                      </p>
                      <p className="mt-1 text-xs opacity-90">
                        {formatDateID(inv.resepsiDate)} • {inv.resepsiTime} WIB
                      </p>
                      <p className="mt-4 text-sm font-bold">{inv.venue}</p>
                      <p className="text-xs opacity-80">{inv.address}</p>
                      <a
                        href={mapsAkad}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn mt-4 bg-white text-black"
                      >
                        <MapPin size={15} /> Google Maps
                      </a>
                    </div>
                  </div>
                </Reveal>
              </section>

              <section className="px-6 py-4">
                <div className="rounded-2xl bg-white p-4 shadow-xs">
                  <Countdown date={inv.akadDate} time={inv.akadTime} />
                </div>
              </section>

              {renderGiftsBlock()}
              {renderWishesBlock()}
            </>
          )}

          {/* LAYOUT 8: ELEGANT LIGHT */}
          {id === "elegant-light" && (
            <>
              <section className="px-8 pb-8 pt-14 text-center">
                <div
                  className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border text-sm font-semibold"
                  style={{
                    borderColor: "var(--primary)",
                    color: "var(--primary)",
                    ...head,
                  }}
                >
                  {initials || "W"}
                </div>
                <h2
                  className="mt-4 text-4xl"
                  style={{ ...head, color: "var(--primary)" }}
                >
                  {inv.nickname}
                </h2>
                <p className="mt-1 text-xs tracking-widest opacity-70">
                  {formatDateID(inv.akadDate)}
                </p>
                {coverSrc && (
                  <div
                    className="mx-auto mt-7 h-64 w-48 overflow-hidden rounded-full p-1.5"
                    style={{ border: "1px solid var(--primary)" }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={coverSrc}
                      alt={inv.nickname}
                      referrerPolicy="no-referrer"
                      className="inv-ken-burns h-full w-full rounded-full object-cover"
                    />
                  </div>
                )}
                {inv.quote && (
                  <p className="mt-7 text-xs italic leading-relaxed opacity-75">
                    “{inv.quote}”
                  </p>
                )}
              </section>

              <section
                id="sec-mempelai"
                className="relative px-8 py-10 text-center"
              >
                <span
                  className="pointer-events-none absolute inset-0 flex items-center justify-center text-[150px] opacity-10"
                  style={{ ...head, color: "var(--primary)" }}
                >
                  &
                </span>
                <div className="relative z-10 space-y-8">
                  <div>
                    <p
                      className="text-3xl"
                      style={{ ...head, color: "var(--primary)" }}
                    >
                      {inv.groomName}
                    </p>
                    <p className="mt-1 text-xs opacity-75">
                      {inv.groomParents}
                    </p>
                  </div>
                  <div>
                    <p
                      className="text-3xl"
                      style={{ ...head, color: "var(--primary)" }}
                    >
                      {inv.brideName}
                    </p>
                    <p className="mt-1 text-xs opacity-75">
                      {inv.brideParents}
                    </p>
                  </div>
                </div>
              </section>

              <section id="sec-acara" className="px-6 py-8 text-center">
                <div
                  className="grid grid-cols-2 divide-x border-y py-6"
                  style={{ borderColor: "var(--primary)" }}
                >
                  {[
                    {
                      title: "Akad Nikah",
                      date: inv.akadDate,
                      time: inv.akadTime,
                    },
                    {
                      title: "Resepsi",
                      date: inv.resepsiDate,
                      time: inv.resepsiTime,
                    },
                  ].map((ev) => (
                    <div key={ev.title} className="px-3">
                      <p
                        className="text-xl"
                        style={{ ...head, color: "var(--primary)" }}
                      >
                        {ev.title}
                      </p>
                      <p className="mt-2 text-xs">{formatDateID(ev.date)}</p>
                      <p className="mt-1 text-xs font-semibold">
                        {ev.time} WIB
                      </p>
                    </div>
                  ))}
                </div>
                <p className="mt-5 text-sm font-semibold">{inv.venue}</p>
                <p className="mt-1 text-xs opacity-70">{inv.address}</p>
                <a
                  href={mapsAkad}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn mt-4 rounded-full px-7"
                  style={{ background: "var(--primary)", color: "#fff" }}
                >
                  <MapPin size={15} /> Google Maps
                </a>
              </section>

              <section className="px-6 py-4">
                <Countdown date={inv.akadDate} time={inv.akadTime} />
              </section>

              {renderGalleryBlock()}
              {renderGiftsBlock()}
              {renderWishesBlock()}
            </>
          )}

          {/* LAYOUT 9: BLOOM BLUE */}
          {id === "bloom-blue" && (
            <>
              <section className="px-6 pb-6 pt-12 text-center">
                <p
                  className="text-[10px] uppercase tracking-[0.35em]"
                  style={{ color: "var(--primary)" }}
                >
                  Porcelain Garden
                </p>
                <h2
                  className="mt-2 text-4xl"
                  style={{ ...head, color: "var(--primary)" }}
                >
                  {inv.nickname}
                </h2>
                {coverSrc && (
                  <div
                    className="mx-auto mt-6 h-60 w-48 overflow-hidden rounded-[50%] border-4 bg-white p-1.5 shadow-md"
                    style={{ borderColor: "var(--accent)" }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={coverSrc}
                      alt={inv.nickname}
                      referrerPolicy="no-referrer"
                      className="inv-ken-burns h-full w-full rounded-[50%] object-cover"
                    />
                  </div>
                )}
                {inv.quote && (
                  <div
                    className="mt-6 rounded-3xl border-2 border-dashed bg-white p-5 text-xs italic leading-relaxed"
                    style={{ borderColor: "var(--accent)" }}
                  >
                    “{inv.quote}”
                  </div>
                )}
              </section>

              <section id="sec-mempelai" className="px-6 py-6 text-center">
                <div className="space-y-4">
                  {[
                    {
                      label: "The Groom",
                      name: inv.groomName,
                      parents: inv.groomParents,
                    },
                    {
                      label: "The Bride",
                      name: inv.brideName,
                      parents: inv.brideParents,
                    },
                  ].map((p) => (
                    <div
                      key={p.label}
                      className="rounded-[40px] border-2 border-dashed bg-white p-6 shadow-xs"
                      style={{ borderColor: "var(--accent)" }}
                    >
                      <span
                        className="rounded-full px-3 py-0.5 text-[10px] font-bold uppercase tracking-widest text-white"
                        style={{ background: "var(--primary)" }}
                      >
                        {p.label}
                      </span>
                      <p
                        className="mt-3 text-2xl"
                        style={{ ...head, color: "var(--primary)" }}
                      >
                        {p.name}
                      </p>
                      <p className="mt-1 text-xs opacity-75">{p.parents}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section
                id="sec-acara"
                className="space-y-4 px-6 py-6 text-center"
              >
                {[
                  {
                    title: "Akad Nikah",
                    date: inv.akadDate,
                    time: inv.akadTime,
                  },
                  {
                    title: "Resepsi",
                    date: inv.resepsiDate,
                    time: inv.resepsiTime,
                  },
                ].map((ev) => (
                  <div
                    key={ev.title}
                    className="rounded-3xl border bg-white p-5 shadow-xs"
                    style={{ borderColor: "var(--accent)" }}
                  >
                    <p
                      className="text-xl"
                      style={{ ...head, color: "var(--primary)" }}
                    >
                      {ev.title}
                    </p>
                    <p className="mt-2 text-xs font-semibold">
                      {formatDateID(ev.date)} • {ev.time} WIB
                    </p>
                    <p className="mt-3 text-sm font-bold">{inv.venue}</p>
                    <p className="text-xs opacity-75">{inv.address}</p>
                    <a
                      href={mapsAkad}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn mt-4 rounded-full px-6"
                      style={{ background: "var(--primary)", color: "#fff" }}
                    >
                      <MapPin size={15} /> Google Maps
                    </a>
                  </div>
                ))}
              </section>

              <section className="px-6 py-4">
                <div
                  className="rounded-3xl border-2 border-dashed bg-white p-4"
                  style={{ borderColor: "var(--accent)" }}
                >
                  <Countdown date={inv.akadDate} time={inv.akadTime} />
                </div>
              </section>

              {renderGalleryBlock()}
              {renderGiftsBlock()}
              {renderWishesBlock()}
            </>
          )}

          {/* LAYOUT 10: WAYANG */}
          {id === "wayang" && (
            <>
              <section className="px-6 pb-6 pt-12 text-center">
                <svg
                  width="40"
                  height="54"
                  viewBox="0 0 54 72"
                  fill="none"
                  className="mx-auto mb-2"
                  style={{ color: "var(--primary)" }}
                >
                  <path
                    d="M27 2L50 42L41 68H13L4 42L27 2Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="currentColor"
                    fillOpacity="0.18"
                  />
                </svg>
                <p
                  className="text-[10px] uppercase tracking-[0.35em]"
                  style={{ color: "var(--primary)" }}
                >
                  Katuran Sugeng Rawuh
                </p>
                <h2
                  className="mt-2 text-4xl"
                  style={{ ...head, color: "var(--primary)" }}
                >
                  {inv.nickname}
                </h2>
                {coverSrc && (
                  <div
                    className="mx-auto mt-6 h-60 w-52 overflow-hidden rounded-t-[90px] shadow-lg"
                    style={{ border: "2px solid var(--primary)" }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={coverSrc}
                      alt={inv.nickname}
                      referrerPolicy="no-referrer"
                      className="inv-ken-burns h-full w-full object-cover"
                    />
                  </div>
                )}
                {inv.quote && (
                  <p className="mt-6 text-xs italic leading-relaxed opacity-85">
                    “{inv.quote}”
                  </p>
                )}
              </section>

              <section id="sec-mempelai" className="px-6 py-6 text-center">
                <div className="rounded-2xl border p-6" style={cardStyle}>
                  <p
                    className="text-[10px] uppercase tracking-widest"
                    style={{ color: "var(--primary)" }}
                  >
                    Putra Saking
                  </p>
                  <p className="mt-1 text-2xl" style={head}>
                    {inv.groomName}
                  </p>
                  <p className="mt-1 text-xs opacity-75">{inv.groomParents}</p>

                  <TemplateDivider id="wayang" color={theme.primary} />

                  <p
                    className="text-[10px] uppercase tracking-widest"
                    style={{ color: "var(--primary)" }}
                  >
                    Putri Saking
                  </p>
                  <p className="mt-1 text-2xl" style={head}>
                    {inv.brideName}
                  </p>
                  <p className="mt-1 text-xs opacity-75">{inv.brideParents}</p>
                </div>
              </section>

              <section
                id="sec-acara"
                className="space-y-4 px-6 py-6 text-center"
              >
                {[
                  {
                    title: "Ijab Qobul",
                    date: inv.akadDate,
                    time: inv.akadTime,
                  },
                  {
                    title: "Pawiwahan",
                    date: inv.resepsiDate,
                    time: inv.resepsiTime,
                  },
                ].map((ev) => (
                  <div
                    key={ev.title}
                    className="rounded-2xl border p-5"
                    style={cardStyle}
                  >
                    <p
                      className="text-2xl"
                      style={{ ...head, color: "var(--primary)" }}
                    >
                      {ev.title}
                    </p>
                    <p className="mt-2 text-xs">
                      {formatDateID(ev.date)} • {ev.time} WIB
                    </p>
                    <p className="mt-3 text-sm font-bold">{inv.venue}</p>
                    <p className="text-xs opacity-75">{inv.address}</p>
                    <a
                      href={mapsAkad}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn mt-4"
                      style={{ background: "var(--primary)", color: "#19120d" }}
                    >
                      <MapPin size={15} /> Peta Lokasi
                    </a>
                  </div>
                ))}
              </section>

              <section className="px-6 py-4">
                <div className="rounded-2xl border p-4" style={cardStyle}>
                  <Countdown date={inv.akadDate} time={inv.akadTime} />
                </div>
              </section>

              {renderGalleryBlock()}
              {renderGiftsBlock()}
              {renderWishesBlock()}
            </>
          )}

          {/* LAYOUT 11: WINTER BLUE */}
          {id === "winter-blue" && (
            <>
              <section className="px-5 pb-4 pt-10 text-center">
                <div className="rounded-3xl border border-white bg-white/80 p-6 shadow-sm backdrop-blur-md">
                  <Snowflake
                    className="mx-auto mb-2"
                    size={20}
                    style={{ color: "var(--primary)" }}
                  />
                  <h2
                    className="text-3xl font-bold"
                    style={{ ...head, color: "var(--primary)" }}
                  >
                    {inv.nickname}
                  </h2>
                  {coverSrc && (
                    <div className="mx-auto mt-5 h-56 w-full overflow-hidden rounded-2xl">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={coverSrc}
                        alt={inv.nickname}
                        referrerPolicy="no-referrer"
                        className="inv-ken-burns h-full w-full object-cover"
                      />
                    </div>
                  )}
                  {inv.quote && (
                    <p className="mt-4 text-xs italic opacity-80">
                      “{inv.quote}”
                    </p>
                  )}
                </div>
              </section>

              <section id="sec-mempelai" className="space-y-3 px-5 py-3">
                <div className="grid grid-cols-2 gap-3 text-left">
                  <div className="rounded-3xl border border-white bg-white/85 p-4 shadow-xs">
                    <p
                      className="text-[10px] font-bold uppercase"
                      style={{ color: "var(--primary)" }}
                    >
                      Groom
                    </p>
                    <p className="mt-1 text-lg font-bold" style={head}>
                      {inv.groomName}
                    </p>
                    <p className="mt-1 text-[11px] opacity-75">
                      {inv.groomParents}
                    </p>
                  </div>
                  <div className="rounded-3xl border border-white bg-white/85 p-4 shadow-xs">
                    <p
                      className="text-[10px] font-bold uppercase"
                      style={{ color: "var(--primary)" }}
                    >
                      Bride
                    </p>
                    <p className="mt-1 text-lg font-bold" style={head}>
                      {inv.brideName}
                    </p>
                    <p className="mt-1 text-[11px] opacity-75">
                      {inv.brideParents}
                    </p>
                  </div>
                </div>
                <div
                  className="rounded-3xl p-4 text-white shadow-sm"
                  style={{ background: "var(--primary)" }}
                >
                  <Countdown date={inv.akadDate} time={inv.akadTime} />
                </div>
              </section>

              <section id="sec-acara" className="space-y-3 px-5 py-5 text-left">
                {[
                  {
                    title: "Akad Nikah",
                    date: inv.akadDate,
                    time: inv.akadTime,
                  },
                  {
                    title: "Resepsi",
                    date: inv.resepsiDate,
                    time: inv.resepsiTime,
                  },
                ].map((ev) => (
                  <div
                    key={ev.title}
                    className="rounded-3xl border border-white bg-white/90 p-5 shadow-xs"
                  >
                    <div className="flex items-center justify-between">
                      <p
                        className="text-xl font-bold"
                        style={{ ...head, color: "var(--primary)" }}
                      >
                        {ev.title}
                      </p>
                      <span
                        className="rounded-full px-3 py-1 text-[11px] font-semibold text-white"
                        style={{ background: "var(--primary)" }}
                      >
                        {ev.time} WIB
                      </span>
                    </div>
                    <p className="mt-1 text-xs opacity-75">
                      {formatDateID(ev.date)}
                    </p>
                    <p className="mt-3 text-sm font-bold">{inv.venue}</p>
                    <p className="text-xs opacity-75">{inv.address}</p>
                    <a
                      href={mapsAkad}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn mt-4 w-full rounded-2xl"
                      style={{ background: "var(--primary)", color: "#fff" }}
                    >
                      <MapPin size={15} /> Buka Google Maps
                    </a>
                  </div>
                ))}
              </section>

              {renderGalleryBlock()}
              {renderGiftsBlock()}
              {renderWishesBlock()}
            </>
          )}

          {/* LAYOUT 12: ROYAL IVORY */}
          {id === "royal-ivory" && (
            <>
              <section className="pb-6">
                <div className="relative h-[430px] w-full overflow-hidden">
                  {coverSrc ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={coverSrc}
                      alt={inv.nickname}
                      referrerPolicy="no-referrer"
                      className="inv-ken-burns h-full w-full object-cover"
                    />
                  ) : (
                    <div
                      className="h-full w-full"
                      style={{
                        background:
                          "linear-gradient(135deg, #e7d8c1 0%, #f8f3eb 100%)",
                      }}
                    />
                  )}
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(28,20,12,0.38) 0%, rgba(28,20,12,0.12) 48%, #f8f3eb 100%)",
                    }}
                  />
                  <div className="absolute inset-x-0 top-7 flex flex-col items-center text-center text-white">
                    <span className="rounded-full border border-white/45 bg-black/20 px-4 py-1 text-[10px] uppercase tracking-[0.35em] backdrop-blur-xs">
                      We Are Getting Married
                    </span>
                  </div>
                  <div className="absolute inset-x-0 bottom-8 px-6 text-center">
                    <h2
                      className="text-4xl"
                      style={{ ...head, color: "var(--primary)" }}
                    >
                      {inv.nickname}
                    </h2>
                    <p className="mt-1.5 text-xs font-medium tracking-widest opacity-80">
                      {formatDateID(inv.akadDate)}
                    </p>
                  </div>
                </div>

                {inv.quote && (
                  <div className="px-5">
                    <div
                      className="relative rounded-3xl border bg-white/90 p-5 text-center shadow-sm"
                      style={{ borderColor: "var(--primary)" }}
                    >
                      <p
                        className="text-[10px] font-semibold uppercase tracking-[0.3em]"
                        style={{ color: "var(--primary)" }}
                      >
                        بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم
                      </p>
                      <p className="mt-3 text-xs italic leading-relaxed opacity-85">
                        “{inv.quote}”
                      </p>
                      <TemplateDivider id="royal-ivory" color={theme.primary} />
                    </div>
                  </div>
                )}
              </section>

              <section id="sec-mempelai" className="px-6 py-6 text-center">
                <p
                  className="text-[10px] font-semibold uppercase tracking-[0.35em] opacity-75"
                  style={{ color: "var(--primary)" }}
                >
                  Bride & Groom
                </p>
                <h3
                  className="mt-1 text-2xl"
                  style={{ ...head, color: "var(--primary)" }}
                >
                  Mempelai
                </h3>
                <div className="mt-6 space-y-4">
                  <div
                    className="rounded-3xl border bg-white/95 p-6 shadow-sm"
                    style={{ borderColor: "var(--primary)" }}
                  >
                    <span
                      className="inline-block rounded-full px-3.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.25em]"
                      style={{
                        background: "var(--bg)",
                        color: "var(--primary)",
                      }}
                    >
                      The Groom
                    </span>
                    <p
                      className="mt-3 text-2xl"
                      style={{ ...head, color: "var(--primary)" }}
                    >
                      {inv.groomName}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed opacity-75">
                      {inv.groomParents}
                    </p>
                  </div>

                  <div
                    className="mx-auto flex h-10 w-10 items-center justify-center rounded-full border bg-white text-lg font-semibold shadow-xs"
                    style={{
                      borderColor: "var(--primary)",
                      color: "var(--primary)",
                      ...head,
                    }}
                  >
                    &
                  </div>

                  <div
                    className="rounded-3xl border bg-white/95 p-6 shadow-sm"
                    style={{ borderColor: "var(--primary)" }}
                  >
                    <span
                      className="inline-block rounded-full px-3.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.25em]"
                      style={{
                        background: "var(--bg)",
                        color: "var(--primary)",
                      }}
                    >
                      The Bride
                    </span>
                    <p
                      className="mt-3 text-2xl"
                      style={{ ...head, color: "var(--primary)" }}
                    >
                      {inv.brideName}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed opacity-75">
                      {inv.brideParents}
                    </p>
                  </div>
                </div>
              </section>

              <section className="px-6 py-4">
                <div
                  className="rounded-3xl p-6 text-center text-white shadow-lg"
                  style={{
                    background:
                      "linear-gradient(135deg, #8b6a3a 0%, #b38e56 100%)",
                  }}
                >
                  <p className="text-[10px] uppercase tracking-[0.35em] opacity-90">
                    Save The Date
                  </p>
                  <h3 className="mb-4 mt-1 text-2xl" style={head}>
                    Menuju Hari Bahagia
                  </h3>
                  <div className="rounded-2xl bg-white/15 p-3 backdrop-blur-xs">
                    <Countdown date={inv.akadDate} time={inv.akadTime} />
                  </div>
                </div>
              </section>

              <section
                id="sec-acara"
                className="space-y-5 px-6 py-6 text-center"
              >
                {[
                  {
                    title: "Akad Nikah",
                    date: inv.akadDate,
                    time: inv.akadTime,
                  },
                  {
                    title: "Resepsi",
                    date: inv.resepsiDate,
                    time: inv.resepsiTime,
                  },
                ].map((ev) => (
                  <div
                    key={ev.title}
                    className="rounded-t-[110px] rounded-b-3xl border-2 bg-white/95 px-6 pb-6 pt-10 shadow-sm"
                    style={{ borderColor: "var(--primary)" }}
                  >
                    <p
                      className="text-[10px] font-semibold uppercase tracking-[0.3em]"
                      style={{ color: "var(--primary)" }}
                    >
                      Wedding Event
                    </p>
                    <p
                      className="mt-1 text-2xl"
                      style={{ ...head, color: "var(--primary)" }}
                    >
                      {ev.title}
                    </p>
                    <TemplateDivider id="royal-ivory" color={theme.primary} />
                    <p className="flex items-center justify-center gap-2 text-sm font-medium">
                      <CalendarDays
                        size={15}
                        style={{ color: "var(--primary)" }}
                      />
                      {formatDateID(ev.date)}
                    </p>
                    <p className="mt-1.5 flex items-center justify-center gap-2 text-sm">
                      <Clock size={15} style={{ color: "var(--primary)" }} />
                      Pukul {ev.time} WIB
                    </p>
                    <p className="mt-4 text-sm font-bold">{inv.venue}</p>
                    <p className="mt-1 text-xs leading-relaxed opacity-75">
                      {inv.address}
                    </p>
                    <a
                      href={mapsAkad}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn mt-5 rounded-full px-6"
                      style={{ background: "var(--primary)", color: "#fff" }}
                    >
                      <MapPin size={16} /> Buka Google Maps
                    </a>
                  </div>
                ))}
              </section>

              {renderGalleryBlock()}
              {renderGiftsBlock()}
              {renderWishesBlock()}
            </>
          )}

          {/* LAYOUT 13: ROMANTIC BOTANICAL */}
          {id === "romantic-botanical" && (
            <>
              <section className="px-6 pb-6 pt-12 text-center">
                <Leaf
                  className="mx-auto mb-2"
                  size={22}
                  style={{ color: "var(--primary)" }}
                />
                <h2
                  className="text-4xl"
                  style={{ ...head, color: "var(--primary)" }}
                >
                  {inv.nickname}
                </h2>
                {inv.quote && (
                  <p className="mt-4 text-xs italic leading-relaxed opacity-80">
                    “{inv.quote}”
                  </p>
                )}
                {coverSrc && (
                  <div
                    className="mx-auto mt-6 h-64 w-56 overflow-hidden rounded-t-full border-4 bg-white p-1 shadow-md"
                    style={{ borderColor: "var(--accent)" }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={coverSrc}
                      alt={inv.nickname}
                      referrerPolicy="no-referrer"
                      className="inv-ken-burns h-full w-full rounded-t-full object-cover"
                    />
                  </div>
                )}
              </section>

              <section id="sec-mempelai" className="px-6 py-6 text-center">
                <div className="grid grid-cols-2 gap-3">
                  <div
                    className="rounded-t-full rounded-b-2xl border bg-white px-3 pb-5 pt-8"
                    style={{ borderColor: "var(--accent)" }}
                  >
                    <p className="text-lg font-bold" style={head}>
                      {inv.groomName}
                    </p>
                    <p className="mt-1 text-[11px] opacity-75">
                      {inv.groomParents}
                    </p>
                  </div>
                  <div
                    className="rounded-t-full rounded-b-2xl border bg-white px-3 pb-5 pt-8"
                    style={{ borderColor: "var(--accent)" }}
                  >
                    <p className="text-lg font-bold" style={head}>
                      {inv.brideName}
                    </p>
                    <p className="mt-1 text-[11px] opacity-75">
                      {inv.brideParents}
                    </p>
                  </div>
                </div>
              </section>

              <section
                id="sec-acara"
                className="space-y-4 px-6 py-6 text-center"
              >
                {[
                  {
                    title: "Akad Nikah",
                    date: inv.akadDate,
                    time: inv.akadTime,
                  },
                  {
                    title: "Resepsi",
                    date: inv.resepsiDate,
                    time: inv.resepsiTime,
                  },
                ].map((ev) => (
                  <div
                    key={ev.title}
                    className="rounded-3xl border bg-white p-5 shadow-xs"
                    style={{ borderColor: "var(--accent)" }}
                  >
                    <p
                      className="text-xl"
                      style={{ ...head, color: "var(--primary)" }}
                    >
                      {ev.title}
                    </p>
                    <p className="mt-2 text-xs font-medium">
                      {formatDateID(ev.date)} • {ev.time} WIB
                    </p>
                    <p className="mt-3 text-sm font-bold">{inv.venue}</p>
                    <p className="text-xs opacity-75">{inv.address}</p>
                    <a
                      href={mapsAkad}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn mt-4 rounded-full px-6"
                      style={{ background: "var(--primary)", color: "#fff" }}
                    >
                      <MapPin size={15} /> Google Maps
                    </a>
                  </div>
                ))}
              </section>

              <section className="px-6 py-4">
                <div
                  className="rounded-3xl border bg-white p-4"
                  style={{ borderColor: "var(--accent)" }}
                >
                  <Countdown date={inv.akadDate} time={inv.akadTime} />
                </div>
              </section>

              {renderGalleryBlock()}
              {renderGiftsBlock()}
              {renderWishesBlock()}
            </>
          )}

          {/* LAYOUT 14: PREMIUM-2 */}
          {id === "premium-2" && (
            <>
              <section className="pb-6">
                <div className="relative h-[420px] w-full overflow-hidden">
                  {coverSrc ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={coverSrc}
                      alt={inv.nickname}
                      referrerPolicy="no-referrer"
                      className="inv-ken-burns h-full w-full object-cover opacity-75"
                    />
                  ) : (
                    <div
                      className="h-full w-full"
                      style={{
                        background:
                          "linear-gradient(135deg, #1d1a16 0%, #11100f 100%)",
                      }}
                    />
                  )}
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(17,16,15,0.55) 0%, rgba(17,16,15,0.15) 45%, #11100f 100%)",
                    }}
                  />
                  <div className="absolute inset-x-0 top-7 flex justify-center">
                    <span
                      className="rounded-full border px-4 py-1 text-[10px] uppercase tracking-[0.4em] backdrop-blur-xs"
                      style={{
                        borderColor: "rgba(214,180,117,0.45)",
                        color: "var(--primary)",
                      }}
                    >
                      The Wedding Celebration
                    </span>
                  </div>
                  <div className="absolute inset-x-0 bottom-6 px-6 text-center">
                    <h2
                      className="text-4xl tracking-wide"
                      style={{ ...head, color: "var(--primary)" }}
                    >
                      {inv.nickname}
                    </h2>
                    <p className="mt-1 text-xs tracking-[0.25em] opacity-75">
                      {formatDateID(inv.akadDate)}
                    </p>
                  </div>
                </div>

                <div className="px-6">
                  <div
                    className="rounded-2xl border p-4"
                    style={{
                      background: "var(--surface)",
                      borderColor: "rgba(214,180,117,0.35)",
                    }}
                  >
                    <Countdown date={inv.akadDate} time={inv.akadTime} />
                  </div>
                </div>

                {inv.quote && (
                  <p className="mt-6 px-7 text-center text-xs italic leading-relaxed opacity-80">
                    “{inv.quote}”
                  </p>
                )}
              </section>

              <section id="sec-mempelai" className="space-y-4 px-6 py-6">
                <div
                  className="mr-5 rounded-2xl border p-5 text-left"
                  style={{
                    background: "var(--surface)",
                    borderColor: "rgba(214,180,117,0.4)",
                  }}
                >
                  <p
                    className="text-[10px] font-semibold uppercase tracking-[0.35em]"
                    style={{ color: "var(--primary)" }}
                  >
                    The Groom
                  </p>
                  <p className="mt-1.5 text-2xl" style={head}>
                    {inv.groomName}
                  </p>
                  <p className="mt-1 text-xs opacity-70">{inv.groomParents}</p>
                </div>

                <div
                  className="ml-5 rounded-2xl border p-5 text-right"
                  style={{
                    background: "var(--surface)",
                    borderColor: "rgba(214,180,117,0.4)",
                  }}
                >
                  <p
                    className="text-[10px] font-semibold uppercase tracking-[0.35em]"
                    style={{ color: "var(--primary)" }}
                  >
                    The Bride
                  </p>
                  <p className="mt-1.5 text-2xl" style={head}>
                    {inv.brideName}
                  </p>
                  <p className="mt-1 text-xs opacity-70">{inv.brideParents}</p>
                </div>
              </section>

              <section id="sec-acara" className="space-y-4 px-6 py-6">
                {[
                  {
                    title: "Akad Nikah",
                    date: inv.akadDate,
                    time: inv.akadTime,
                  },
                  {
                    title: "Resepsi",
                    date: inv.resepsiDate,
                    time: inv.resepsiTime,
                  },
                ].map((ev) => (
                  <div
                    key={ev.title}
                    className="rounded-3xl border p-6 text-center"
                    style={{
                      background: "var(--surface)",
                      borderColor: "rgba(214,180,117,0.45)",
                    }}
                  >
                    <p
                      className="text-2xl"
                      style={{ ...head, color: "var(--primary)" }}
                    >
                      {ev.title}
                    </p>
                    <TemplateDivider id="premium-2" color={theme.primary} />
                    <p className="text-xs font-medium tracking-wider">
                      {formatDateID(ev.date)} • {ev.time} WIB
                    </p>
                    <p className="mt-4 text-sm font-bold">{inv.venue}</p>
                    <p className="mt-1 text-xs opacity-70">{inv.address}</p>
                    <a
                      href={mapsAkad}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn mt-5 rounded-full px-6 font-semibold"
                      style={{ background: "var(--primary)", color: "#11100f" }}
                    >
                      <MapPin size={15} /> Google Maps
                    </a>
                  </div>
                ))}
              </section>

              {renderGalleryBlock()}
              {renderGiftsBlock()}
              {renderWishesBlock()}
            </>
          )}

          {/* LAYOUT 15: PREMIUM-3 */}
          {id === "premium-3" && (
            <>
              <section className="px-6 pb-6 pt-10 text-center">
                <div className="relative">
                  {coverSrc && (
                    <div
                      className="mx-auto h-64 w-52 overflow-hidden rounded-t-[130px] rounded-b-3xl border-4 bg-white shadow-md"
                      style={{ borderColor: "#ffffff" }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={coverSrc}
                        alt={inv.nickname}
                        referrerPolicy="no-referrer"
                        className="inv-ken-burns h-full w-full object-cover"
                      />
                    </div>
                  )}
                  <div
                    className="mx-auto -mt-6 flex h-12 w-12 items-center justify-center rounded-full border-2 bg-white text-xs font-bold shadow-md"
                    style={{
                      borderColor: "var(--primary)",
                      color: "var(--primary)",
                      ...head,
                    }}
                  >
                    {initials || "W"}
                  </div>
                </div>

                <h2
                  className="mt-4 text-4xl font-bold"
                  style={{ ...head, color: "var(--primary)" }}
                >
                  {inv.nickname}
                </h2>
                {inv.quote && (
                  <div
                    className="mt-5 rounded-3xl border bg-white p-5 text-xs italic leading-relaxed shadow-xs"
                    style={{ borderColor: "var(--accent)" }}
                  >
                    “{inv.quote}”
                  </div>
                )}
              </section>

              <section
                id="sec-mempelai"
                className="space-y-4 px-6 py-6 text-center"
              >
                {[
                  {
                    role: "The Groom",
                    name: inv.groomName,
                    parents: inv.groomParents,
                  },
                  {
                    role: "The Bride",
                    name: inv.brideName,
                    parents: inv.brideParents,
                  },
                ].map((person) => (
                  <div
                    key={person.role}
                    className="rounded-3xl border bg-white p-6 shadow-xs"
                    style={{ borderColor: "var(--accent)" }}
                  >
                    <span
                      className="rounded-full px-3.5 py-1 text-[10px] font-bold uppercase tracking-widest text-white"
                      style={{ background: "var(--primary)" }}
                    >
                      {person.role}
                    </span>
                    <p
                      className="mt-3 text-2xl font-bold"
                      style={{ ...head, color: "var(--primary)" }}
                    >
                      {person.name}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed opacity-75">
                      {person.parents}
                    </p>
                  </div>
                ))}
              </section>

              <section className="px-6 py-4">
                <div
                  className="rounded-3xl p-5 text-center text-white shadow-md"
                  style={{ background: "var(--primary)" }}
                >
                  <p className="mb-3 text-[10px] uppercase tracking-[0.35em] opacity-85">
                    Counting Down The Days
                  </p>
                  <Countdown date={inv.akadDate} time={inv.akadTime} />
                </div>
              </section>

              <section
                id="sec-acara"
                className="space-y-5 px-6 py-6 text-center"
              >
                {[
                  {
                    title: "Akad Nikah",
                    date: inv.akadDate,
                    time: inv.akadTime,
                  },
                  {
                    title: "Resepsi",
                    date: inv.resepsiDate,
                    time: inv.resepsiTime,
                  },
                ].map((ev) => (
                  <div
                    key={ev.title}
                    className="rounded-3xl border border-b-4 border-r-4 bg-white p-6 shadow-xs"
                    style={{
                      borderColor: "var(--accent)",
                      borderBottomColor: "var(--primary)",
                      borderRightColor: "var(--primary)",
                    }}
                  >
                    <p
                      className="text-2xl font-bold"
                      style={{ ...head, color: "var(--primary)" }}
                    >
                      {ev.title}
                    </p>
                    <p className="mt-2 text-xs font-semibold">
                      {formatDateID(ev.date)} • {ev.time} WIB
                    </p>
                    <p className="mt-3 text-sm font-bold">{inv.venue}</p>
                    <p className="mt-1 text-xs opacity-75">{inv.address}</p>
                    <a
                      href={mapsAkad}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn mt-4 rounded-full px-6"
                      style={{ background: "var(--primary)", color: "#fff" }}
                    >
                      <MapPin size={15} /> Google Maps
                    </a>
                  </div>
                ))}
              </section>

              {renderGalleryBlock()}
              {renderGiftsBlock()}
              {renderWishesBlock()}
            </>
          )}

          {/* LAYOUT 16: BLUE BLOSSOM */}
          {id === "blue-blossom" && (
            <>
              <section
                className="relative overflow-hidden px-6 pb-8 pt-12 text-center"
                style={{
                  background:
                    "linear-gradient(180deg, #e5eff9 0%, #f0f6fc 100%)",
                }}
              >
                <BlueBlossomCorner position="top-left" />
                <p
                  className="relative z-10 text-[10px] font-semibold uppercase tracking-[0.35em]"
                  style={{ color: "var(--primary)" }}
                >
                  The Wedding Of
                </p>
                <h2
                  className="relative z-10 mt-2 text-4xl font-bold"
                  style={{ ...head, color: "var(--primary)" }}
                >
                  {inv.nickname}
                </h2>
                {coverSrc && (
                  <div
                    className="relative z-10 mx-auto mt-6 h-60 w-48 overflow-hidden rounded-[50%] border-4 bg-white p-1.5 shadow-md"
                    style={{ borderColor: "var(--accent)" }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={coverSrc}
                      alt={inv.nickname}
                      referrerPolicy="no-referrer"
                      className="inv-ken-burns h-full w-full rounded-[50%] object-cover"
                    />
                  </div>
                )}
                {inv.quote && (
                  <div
                    className="relative z-10 mt-6 rounded-3xl border bg-white/95 p-5 text-xs italic leading-relaxed shadow-xs"
                    style={{ borderColor: "var(--accent)" }}
                  >
                    “{inv.quote}”
                    <TemplateDivider id="blue-blossom" color={theme.primary} />
                  </div>
                )}
              </section>

              <section id="sec-mempelai" className="px-6 py-6 text-center">
                <p
                  className="text-[10px] font-semibold uppercase tracking-[0.35em]"
                  style={{ color: "var(--primary)" }}
                >
                  Bride & Groom
                </p>
                <h3
                  className="mt-1 text-2xl font-bold"
                  style={{ ...head, color: "var(--primary)" }}
                >
                  Mempelai
                </h3>
                <div className="mt-5 space-y-4">
                  {[
                    {
                      badge: "Mempelai Pria",
                      name: inv.groomName,
                      parents: inv.groomParents,
                    },
                    {
                      badge: "Mempelai Wanita",
                      name: inv.brideName,
                      parents: inv.brideParents,
                    },
                  ].map((person) => (
                    <div
                      key={person.badge}
                      className="rounded-t-[100px] rounded-b-3xl border-2 bg-white px-6 pb-6 pt-9 shadow-xs"
                      style={{ borderColor: "var(--accent)" }}
                    >
                      <span
                        className="rounded-full px-3.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-white"
                        style={{ background: "var(--primary)" }}
                      >
                        {person.badge}
                      </span>
                      <p
                        className="mt-3 text-2xl font-bold"
                        style={{ ...head, color: "var(--primary)" }}
                      >
                        {person.name}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed opacity-75">
                        {person.parents}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section className="px-6 py-4">
                <div
                  className="rounded-3xl p-6 text-center text-white shadow-md"
                  style={{
                    background:
                      "linear-gradient(135deg, #244b75 0%, #3d74ad 100%)",
                  }}
                >
                  <p className="text-[10px] uppercase tracking-[0.35em] opacity-90">
                    Save The Date
                  </p>
                  <h3 className="mb-4 mt-1 text-2xl" style={head}>
                    Menuju Hari Bahagia
                  </h3>
                  <div className="rounded-2xl bg-white/15 p-3">
                    <Countdown date={inv.akadDate} time={inv.akadTime} />
                  </div>
                </div>
              </section>

              <section
                id="sec-acara"
                className="space-y-4 px-6 py-6 text-center"
              >
                {[
                  {
                    title: "Akad Nikah",
                    date: inv.akadDate,
                    time: inv.akadTime,
                  },
                  {
                    title: "Resepsi",
                    date: inv.resepsiDate,
                    time: inv.resepsiTime,
                  },
                ].map((ev) => (
                  <div
                    key={ev.title}
                    className="relative overflow-hidden rounded-3xl border bg-white p-6 shadow-xs"
                    style={{ borderColor: "var(--accent)" }}
                  >
                    <p
                      className="text-2xl font-bold"
                      style={{ ...head, color: "var(--primary)" }}
                    >
                      {ev.title}
                    </p>
                    <TemplateDivider id="blue-blossom" color={theme.primary} />
                    <p className="flex items-center justify-center gap-2 text-sm font-medium">
                      <CalendarDays
                        size={15}
                        style={{ color: "var(--primary)" }}
                      />
                      {formatDateID(ev.date)}
                    </p>
                    <p className="mt-1.5 flex items-center justify-center gap-2 text-sm">
                      <Clock size={15} style={{ color: "var(--primary)" }} />
                      Pukul {ev.time} WIB
                    </p>
                    <p className="mt-4 text-sm font-bold">{inv.venue}</p>
                    <p className="mt-1 text-xs leading-relaxed opacity-75">
                      {inv.address}
                    </p>
                    <a
                      href={mapsAkad}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn mt-5 rounded-full px-6"
                      style={{ background: "var(--primary)", color: "#fff" }}
                    >
                      <MapPin size={15} /> Buka Google Maps
                    </a>
                  </div>
                ))}
              </section>

              {renderGalleryBlock()}
              {renderGiftsBlock()}
              {renderWishesBlock()}
            </>
          )}

          {/* ================= FOOTER UMUM ================= */}
          <footer className="px-6 pb-6 pt-8 text-center">
            <p className="text-xs opacity-70">
              Merupakan suatu kehormatan bagi kami atas kehadiran Anda.
            </p>
            <p
              className="mt-3 text-2xl"
              style={{ ...head, color: "var(--primary)" }}
            >
              {inv.nickname}
            </p>
          </footer>

          {/* Dock Navigasi Bawah */}
          {DOCK_TEMPLATES.includes(id) && (
            <nav
              className={`${
                embedded
                  ? "sticky bottom-3 mx-auto"
                  : "fixed bottom-4 left-1/2 -translate-x-1/2"
              } z-40 flex w-fit items-center gap-4 rounded-full px-5 py-2.5 shadow-xl backdrop-blur-md transition-transform`}
              style={{
                background: "var(--primary)",
                color: id === "premium-2" ? "#11100f" : "#fff",
              }}
            >
              <button
                onClick={() => scrollToSection("sec-mempelai")}
                aria-label="Mempelai"
                className="transition-transform hover:scale-110 active:scale-95"
              >
                <Users size={17} />
              </button>
              <button
                onClick={() => scrollToSection("sec-acara")}
                aria-label="Acara"
                className="transition-transform hover:scale-110 active:scale-95"
              >
                <CalendarDays size={17} />
              </button>
              <button
                onClick={() => scrollToSection("sec-galeri")}
                aria-label="Galeri"
                className="transition-transform hover:scale-110 active:scale-95"
              >
                <ImageIcon size={17} />
              </button>
              <button
                onClick={() => scrollToSection("sec-kado")}
                aria-label="Kado"
                className="transition-transform hover:scale-110 active:scale-95"
              >
                <Gift size={17} />
              </button>
              <button
                onClick={() => scrollToSection("sec-ucapan")}
                aria-label="Ucapan"
                className="transition-transform hover:scale-110 active:scale-95"
              >
                <MessageSquareHeart size={17} />
              </button>
            </nav>
          )}
        </div>
      )}

      {/* ================= MODAL LIGHTBOX GALERI ================= */}
      {lightboxIdx !== null && galleryItems[lightboxIdx] && (
        <div
          onClick={() => setLightboxIdx(null)}
          className={`${
            embedded ? "absolute" : "fixed"
          } inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm`}
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Tutup foto"
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
          >
            <X size={18} />
          </button>

          {galleryItems.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx(
                    (lightboxIdx - 1 + galleryItems.length) %
                      galleryItems.length,
                  );
                }}
                aria-label="Foto sebelumnya"
                className="absolute left-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIdx((lightboxIdx + 1) % galleryItems.length);
                }}
                aria-label="Foto berikutnya"
                className="absolute right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
              >
                <ChevronRight size={20} />
              </button>
            </>
          )}

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={resolveImageUrl(galleryItems[lightboxIdx])}
            alt={`Preview ${lightboxIdx + 1}`}
            referrerPolicy="no-referrer"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[82%] max-w-full rounded-2xl object-contain shadow-2xl"
          />
          <span className="absolute bottom-4 rounded-full bg-white/15 px-3 py-1 text-xs text-white">
            {lightboxIdx + 1} / {galleryItems.length}
          </span>
        </div>
      )}
    </div>
  );
}
 