"use client";

import { useEffect, useRef, useState } from "react";
import {
  CalendarDays,
  Check,
  Clock,
  Copy,
  CreditCard,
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
  Users,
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
];

const BOTANICAL_ARCH_TEMPLATES: readonly TemplateId[] = [
  "sakinah-blossom",
  "bloom-blue",
  "mildness",
  "romantic-botanical",
];

const EDITORIAL_SPLIT_TEMPLATES: readonly TemplateId[] = [
  "serein",
  "elegant-light",
  "winter-blue",
];

const MAGAZINE_TEMPLATES: readonly TemplateId[] = [
  "timeless-snapshot",
  "snap-photo",
];

const DOCK_TEMPLATES: readonly TemplateId[] = [
  "serein",
  "mildness",
  "snap-photo",
  "winter-blue",
  "royal-ivory",
  "romantic-botanical",
];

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

  if (id === "royal-ivory") {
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

  if (BOTANICAL_ARCH_TEMPLATES.includes(id)) {
    return (
      <div
        className="my-5 flex items-center justify-center gap-2"
        style={{ color }}
      >
        <span
          className="h-[1px] w-10 opacity-35"
          style={{ background: color }}
        />
        <svg width="28" height="16" viewBox="0 0 28 16" fill="none">
          <path
            d="M14 14C14 8 8 4 2 6C6 11 10 13 14 14ZM14 14C14 8 20 4 26 6C22 11 18 13 14 14Z"
            stroke="currentColor"
            strokeWidth="1.3"
            fill="currentColor"
            fillOpacity="0.2"
          />
        </svg>
        <span
          className="h-[1px] w-10 opacity-35"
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
  const [playing, setPlaying] = useState(false);
  const [copied, setCopied] = useState<number | null>(null);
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
  const isRoyalIvory = id === "royal-ivory";
  const isBotanicalArch = BOTANICAL_ARCH_TEMPLATES.includes(id);
  const isEditorialSplit = EDITORIAL_SPLIT_TEMPLATES.includes(id);
  const isMagazine = MAGAZINE_TEMPLATES.includes(id);

  function openInvitation() {
    setOpened(true);
    const a = audioRef.current;
    if (a && musicSrc) {
      a.volume = 0.6;
      a.play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    }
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

  const cardStyle: React.CSSProperties = {
    background: "var(--surface)",
    border: isDark ? "1.5px solid var(--primary)" : "1px solid var(--accent)",
  };

  return (
    <div
      ref={containerRef}
      style={style}
      className="relative mx-auto w-full max-w-[430px] overflow-x-hidden"
    >
      {musicSrc && (
        <audio ref={audioRef} src={musicSrc} loop preload="metadata" />
      )}

      {/* ================= 13 VARIASI COVER DEPAN ================= */}
      {!opened ? (
        <>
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
                      className="h-full w-full object-cover"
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
                  className="btn mt-4 rounded-full px-6"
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
                  className="mx-auto mb-2"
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
                      className="h-full w-full rounded-full object-cover"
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
                  className="btn mt-4"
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
              className={`relative flex ${coverHeight} flex-col items-center justify-end text-center`}
            >
              {coverSrc && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={coverSrc}
                  alt="Cover"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 h-full w-full object-cover opacity-55"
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
                  className="btn mt-5"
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
              className={`relative flex ${coverHeight} flex-col items-center justify-end text-center`}
            >
              {coverSrc && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={coverSrc}
                  alt="Cover"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 h-full w-full object-cover"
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
                  className="btn mt-4"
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
                className="w-full flex items-center justify-between border-b pb-2 text-[10px] font-mono uppercase tracking-widest opacity-70"
                style={{ borderColor: "var(--accent)" }}
              >
                <span>NO. 01 — ARCHIVE</span>
                <span>{inv.akadDate}</span>
              </div>

              <div
                className="-rotate-2 bg-white p-3 pb-7 shadow-xl border"
                style={{ borderColor: "var(--accent)" }}
              >
                <div className="h-56 w-52 overflow-hidden bg-gray-100">
                  {coverSrc && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={coverSrc}
                      alt="Cover"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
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
                  className="btn mt-4"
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
                    className="h-full w-full object-cover"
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
                  className="btn mt-4 rounded-full px-6"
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
              className={`relative flex ${coverHeight} flex-col justify-between p-4`}
            >
              {coverSrc && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={coverSrc}
                  alt="Cover"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 h-full w-full object-cover"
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
                  className="btn mt-4 w-full"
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
                      className="h-full w-full rounded-t-full object-cover"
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
                  className="btn mt-4"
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
                      className="h-full w-full rounded-[50%] object-cover"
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
                  className="btn mt-4 rounded-full px-6"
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
                  className="btn mt-4"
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
                      className="h-full w-full rounded-2xl object-cover"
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
                  className="btn mt-3 w-full rounded-xl"
                  style={{ background: "var(--primary)", color: "#fff" }}
                >
                  <MailOpen size={16} /> Buka Undangan
                </button>
              </div>
            </section>
          )}

          {/* 12. ROYAL IVORY (WebsiteInvite Full-Bleed Luxury Cover) */}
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
                  className="absolute inset-0 h-full w-full object-cover"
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
                    className="btn mt-3.5 w-full rounded-full shadow-md"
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
                      className="h-full w-full rounded-t-full object-cover"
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
                  className="btn mt-3 w-full rounded-full"
                  style={{ background: "var(--primary)", color: "#fff" }}
                >
                  <MailOpen size={16} /> Buka Undangan
                </button>
              </div>
            </section>
          )}
        </>
      ) : (
        /* ================= ISI UNDANGAN SETELAH DIBUKA (BERBEDA TIAP GAYA TEMA) ================= */
        <div className="fade-in pb-24">
          {musicSrc && (
            <button
              onClick={toggleMusic}
              aria-label="Putar/jeda musik"
              className={`${embedded ? "sticky float-right mr-4 mt-4" : "fixed bottom-20 right-5"} z-40 flex h-10 w-10 items-center justify-center rounded-full shadow-lg`}
              style={{
                background: "var(--primary)",
                color: isDark ? "#19120d" : "#fff",
              }}
            >
              {playing ? <Pause size={16} /> : <Music size={16} />}
            </button>
          )}

          {/* ================= 1. HERO SECTION ================= */}
          {isRoyalIvory ? (
            <section className="pb-6">
              <div className="relative h-[430px] w-full overflow-hidden">
                {coverSrc ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={coverSrc}
                    alt={inv.nickname}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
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
          ) : id === "snap-photo" ? (
            <section className="pb-6">
              <div className="relative h-72 w-full">
                {coverSrc && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={coverSrc}
                    alt={inv.nickname}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                )}
                <div className="absolute inset-0 bg-black/30" />
              </div>
              <div
                className="relative mx-4 -mt-12 rounded-3xl p-6 text-center shadow-lg"
                style={cardStyle}
              >
                <p className="text-[10px] uppercase tracking-[0.35em] opacity-70">
                  The Wedding Of
                </p>
                <h2
                  className="mt-2 text-3xl"
                  style={{ ...head, color: "var(--primary)" }}
                >
                  {inv.nickname}
                </h2>
                <p className="mt-1 text-xs opacity-75">
                  {formatDateID(inv.akadDate)}
                </p>
                {inv.quote && (
                  <p className="mt-4 text-xs italic leading-relaxed opacity-80">
                    “{inv.quote}”
                  </p>
                )}
              </div>
            </section>
          ) : id === "timeless-snapshot" ? (
            <section className="px-6 pb-8 pt-10 text-center">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] opacity-65">
                CAPTURED MOMENT
              </p>
              <h2 className="mt-2 text-3xl" style={head}>
                {inv.nickname}
              </h2>
              {coverSrc && (
                <div
                  className="mx-auto mt-6 w-56 rotate-1 border bg-white p-2.5 pb-6 shadow-md"
                  style={{ borderColor: "var(--accent)" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={coverSrc}
                    alt={inv.nickname}
                    referrerPolicy="no-referrer"
                    className="h-60 w-full object-cover"
                  />
                  <p className="mt-2 font-mono text-[10px] opacity-60">
                    {formatDateID(inv.akadDate)}
                  </p>
                </div>
              )}
              {inv.quote && (
                <p className="mt-6 text-xs italic leading-relaxed opacity-80">
                  “{inv.quote}”
                </p>
              )}
            </section>
          ) : isDark ? (
            <section className="relative px-6 pb-8 pt-12 text-center">
              <div
                className="rounded-3xl border-2 p-6 shadow-xl"
                style={{
                  background: "var(--surface)",
                  borderColor: "var(--primary)",
                }}
              >
                {id === "wayang" && (
                  <svg
                    width="36"
                    height="48"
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
                )}
                {id === "celestial-love" && (
                  <Sparkles
                    className="mx-auto mb-2"
                    size={20}
                    style={{ color: "var(--primary)" }}
                  />
                )}
                <p
                  className="text-[10px] uppercase tracking-[0.4em]"
                  style={{ color: "var(--primary)" }}
                >
                  The Royal Celebration
                </p>
                <h2
                  className="mt-2 text-4xl"
                  style={{ ...head, color: "var(--primary)" }}
                >
                  {inv.nickname}
                </h2>
                {coverSrc && (
                  <img
                    src={coverSrc}
                    alt={inv.nickname}
                    referrerPolicy="no-referrer"
                    className={`mx-auto mt-5 h-56 w-52 object-cover shadow-lg ${
                      id === "celestial-love"
                        ? "rounded-full w-56"
                        : "rounded-2xl"
                    }`}
                    style={{ border: "2px solid var(--primary)" }}
                  />
                )}
                {inv.quote && (
                  <p className="mt-5 text-xs italic leading-relaxed opacity-85">
                    “{inv.quote}”
                  </p>
                )}
              </div>
            </section>
          ) : (
            <section className="px-6 pb-8 pt-12 text-center">
              {id === "winter-blue" && (
                <Snowflake
                  className="mx-auto mb-2"
                  size={20}
                  style={{ color: "var(--primary)" }}
                />
              )}
              {id === "romantic-botanical" && (
                <Leaf
                  className="mx-auto mb-2"
                  size={20}
                  style={{ color: "var(--primary)" }}
                />
              )}
              {id === "sakinah-blossom" && (
                <p className="mb-2 text-xs opacity-80">
                  Assalamu’alaikum Warahmatullahi Wabarakatuh
                </p>
              )}
              <p className="text-xs uppercase tracking-[0.35em] opacity-70">
                Kami Mengundang Anda
              </p>
              <h2
                className="mt-2 text-4xl"
                style={{ ...head, color: "var(--primary)" }}
              >
                {inv.nickname}
              </h2>
              {coverSrc && (
                <img
                  src={coverSrc}
                  alt={inv.nickname}
                  referrerPolicy="no-referrer"
                  className={`mx-auto mt-6 h-64 w-52 object-cover shadow-md ${
                    id === "bloom-blue"
                      ? "rounded-full h-52 w-52"
                      : id === "winter-blue"
                        ? "rounded-3xl"
                        : "rounded-t-full"
                  }`}
                  style={{
                    border:
                      id === "winter-blue"
                        ? "4px solid #ffffff"
                        : "3px solid var(--accent)",
                  }}
                />
              )}
              {inv.quote && (
                <p className="mt-6 text-sm italic leading-relaxed opacity-80">
                  “{inv.quote}”
                </p>
              )}
            </section>
          )}

          {/* ================= 2. MEMPELAI SECTION ================= */}
          <section id="sec-mempelai" className="px-6 py-8 text-center">
            <Reveal>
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

              {isRoyalIvory ? (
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
              ) : isMagazine || isBotanicalArch ? (
                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div
                    className={`p-4 shadow-xs ${isBotanicalArch ? "rounded-t-full rounded-b-2xl pt-7" : "rounded-2xl"}`}
                    style={cardStyle}
                  >
                    <p
                      className="text-[10px] font-semibold uppercase tracking-wider"
                      style={{ color: "var(--primary)" }}
                    >
                      The Groom
                    </p>
                    <p className="mt-2 text-lg font-semibold" style={head}>
                      {inv.groomName}
                    </p>
                    <p className="mt-1 text-[11px] opacity-75">
                      {inv.groomParents}
                    </p>
                  </div>
                  <div
                    className={`p-4 shadow-xs ${isBotanicalArch ? "rounded-t-full rounded-b-2xl pt-7" : "rounded-2xl"}`}
                    style={cardStyle}
                  >
                    <p
                      className="text-[10px] font-semibold uppercase tracking-wider"
                      style={{ color: "var(--primary)" }}
                    >
                      The Bride
                    </p>
                    <p className="mt-2 text-lg font-semibold" style={head}>
                      {inv.brideName}
                    </p>
                    <p className="mt-1 text-[11px] opacity-75">
                      {inv.brideParents}
                    </p>
                  </div>
                </div>
              ) : (
                <div
                  className="mt-6 rounded-3xl p-6 shadow-sm"
                  style={cardStyle}
                >
                  <div>
                    <p className="text-2xl" style={head}>
                      {inv.groomName}
                    </p>
                    <p className="mt-1 text-xs opacity-75">
                      {inv.groomParents}
                    </p>
                  </div>
                  <TemplateDivider id={id} color={theme.primary} />
                  <div>
                    <p className="text-2xl" style={head}>
                      {inv.brideName}
                    </p>
                    <p className="mt-1 text-xs opacity-75">
                      {inv.brideParents}
                    </p>
                  </div>
                </div>
              )}
            </Reveal>
          </section>

          {/* ================= 3. COUNTDOWN SECTION ================= */}
          <section className="px-6 py-6">
            <Reveal>
              {isRoyalIvory ? (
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
                  <h3 className="mt-1 mb-4 text-2xl" style={head}>
                    Menuju Hari Bahagia
                  </h3>
                  <div className="rounded-2xl bg-white/15 p-3 backdrop-blur-xs">
                    <Countdown date={inv.akadDate} time={inv.akadTime} />
                  </div>
                </div>
              ) : (
                <>
                  <h3
                    className="mb-4 text-center text-2xl"
                    style={{ ...head, color: "var(--primary)" }}
                  >
                    Menuju Hari Bahagia
                  </h3>
                  <div className="rounded-2xl p-4" style={cardStyle}>
                    <Countdown date={inv.akadDate} time={inv.akadTime} />
                  </div>
                </>
              )}
            </Reveal>
          </section>

          {/* ================= 4. RANGKAIAN ACARA SECTION ================= */}
          <section id="sec-acara" className="px-6 py-8">
            <Reveal>
              <h3
                className="mb-5 text-center text-2xl"
                style={{ ...head, color: "var(--primary)" }}
              >
                Rangkaian Acara
              </h3>

              {isRoyalIvory ? (
                <div className="space-y-5">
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
                      className="rounded-t-[110px] rounded-b-3xl border-2 bg-white/95 px-6 pb-6 pt-10 text-center shadow-sm"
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
                        style={{
                          background: "var(--primary)",
                          color: "#fff",
                        }}
                      >
                        <MapPin size={16} /> Buka Google Maps
                      </a>
                    </div>
                  ))}
                </div>
              ) : isEditorialSplit ? (
                <div className="space-y-4">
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
                        className="rounded-2xl p-4 text-center shadow-xs"
                        style={cardStyle}
                      >
                        <p
                          className="text-lg font-semibold"
                          style={{ ...head, color: "var(--primary)" }}
                        >
                          {ev.title}
                        </p>
                        <p className="mt-2 text-xs font-medium">
                          {formatDateID(ev.date)}
                        </p>
                        <p className="mt-1 text-xs opacity-75">{ev.time} WIB</p>
                      </div>
                    ))}
                  </div>
                  <div
                    className="rounded-2xl p-5 text-center shadow-xs"
                    style={cardStyle}
                  >
                    <p className="text-sm font-semibold">{inv.venue}</p>
                    <p className="mt-1 text-xs opacity-75">{inv.address}</p>
                    <a
                      href={mapsAkad}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn mt-4"
                      style={{
                        background: "var(--primary)",
                        color: "#fff",
                      }}
                    >
                      <MapPin size={16} /> Buka Google Maps
                    </a>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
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
                      className="rounded-2xl p-5 text-center shadow-sm"
                      style={cardStyle}
                    >
                      <p
                        className="text-xl"
                        style={{ ...head, color: "var(--primary)" }}
                      >
                        {ev.title}
                      </p>
                      <p className="mt-3 flex items-center justify-center gap-2 text-sm">
                        <CalendarDays size={15} /> {formatDateID(ev.date)}
                      </p>
                      <p className="mt-1 flex items-center justify-center gap-2 text-sm">
                        <Clock size={15} /> {ev.time} WIB
                      </p>
                      <p className="mt-3 text-sm font-semibold">{inv.venue}</p>
                      <p className="mt-1 text-xs opacity-75">{inv.address}</p>
                      <a
                        href={mapsAkad}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn mt-4"
                        style={{
                          background: "var(--primary)",
                          color: isDark ? "#19120d" : "#fff",
                        }}
                      >
                        <MapPin size={16} /> Buka Google Maps
                      </a>
                    </div>
                  ))}
                </div>
              )}
            </Reveal>
          </section>

          {/* ================= 5. GALERI SECTION ================= */}
          {inv.gallery.filter(Boolean).length > 0 && (
            <section id="sec-galeri" className="px-6 py-8">
              <Reveal>
                <h3
                  className="mb-4 text-center text-2xl"
                  style={{ ...head, color: "var(--primary)" }}
                >
                  Galeri
                </h3>
                {id === "timeless-snapshot" ? (
                  <div className="grid grid-cols-2 gap-3">
                    {inv.gallery.filter(Boolean).map((src, i) => (
                      <div
                        key={i}
                        className={`flex items-center justify-center border bg-white p-2 pb-5 shadow-sm ${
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
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-2.5">
                    {inv.gallery.filter(Boolean).map((src, i) => (
                      <div
                        key={i}
                        className={`flex items-center justify-center overflow-hidden shadow-sm ${
                          isRoyalIvory ? "rounded-2xl p-1.5" : "rounded-xl"
                        } ${i % 3 === 0 ? "col-span-2" : ""}`}
                        style={
                          isRoyalIvory
                            ? {
                                background: "#fff",
                                border: "1px solid var(--primary)",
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
                          className={`w-full object-contain ${
                            isRoyalIvory ? "rounded-xl" : ""
                          } ${i % 3 === 0 ? "max-h-64" : "max-h-40"}`}
                        />
                      </div>
                    ))}
                  </div>
                )}
              </Reveal>
            </section>
          )}

          {/* ================= 6. AMPLOP DIGITAL SECTION ================= */}
          {inv.gifts.filter((g) => g.number).length > 0 && (
            <section id="sec-kado" className="px-6 py-8">
              <Reveal>
                <h3
                  className="text-center text-2xl"
                  style={{ ...head, color: "var(--primary)" }}
                >
                  Amplop Digital
                </h3>
                <p className="mb-5 mt-2 text-center text-xs opacity-75">
                  Doa restu Anda adalah hadiah terbaik. Namun jika ingin memberi
                  tanda kasih, dapat melalui:
                </p>
                {inv.gifts
                  .filter((g) => g.number)
                  .map((g, i) =>
                    isRoyalIvory ? (
                      <div
                        key={i}
                        className="mb-4 rounded-3xl p-5 text-white shadow-lg"
                        style={{
                          background:
                            "linear-gradient(135deg, #2d2419 0%, #6e5430 60%, #9e7b47 100%)",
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
                            className="flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-semibold shadow-sm"
                            style={{ color: "#2d2419" }}
                          >
                            {copied === i ? (
                              <Check size={14} />
                            ) : (
                              <Copy size={14} />
                            )}
                            {copied === i ? "Tersalin!" : "Salin"}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div
                        key={i}
                        className="mb-3 rounded-2xl p-5 text-center shadow-sm"
                        style={cardStyle}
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
                        <p className="mt-1 text-xs opacity-75">
                          a.n. {g.owner}
                        </p>
                        <button
                          onClick={() => handleCopy(g.number, i)}
                          className="btn mt-3"
                          style={{
                            background: "var(--primary)",
                            color: isDark ? "#19120d" : "#fff",
                          }}
                        >
                          {copied === i ? (
                            <Check size={16} />
                          ) : (
                            <Copy size={16} />
                          )}
                          {copied === i ? "Tersalin!" : "Salin Nomor"}
                        </button>
                      </div>
                    ),
                  )}
              </Reveal>
            </section>
          )}

          {/* ================= 7. UCAPAN & DOA SECTION ================= */}
          <section id="sec-ucapan" className="px-6 py-8">
            <Reveal>
              <h3
                className="mb-4 text-center text-2xl"
                style={{ ...head, color: "var(--primary)" }}
              >
                Ucapan & Doa
              </h3>
              <form
                onSubmit={submitWish}
                className="space-y-2 rounded-2xl p-4"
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
                  className={`btn w-full ${isRoyalIvory ? "rounded-full" : ""}`}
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
                    className="flex items-start gap-3 rounded-2xl p-3.5 text-sm"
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
              } z-40 flex w-fit items-center gap-4 rounded-full px-5 py-2.5 shadow-xl`}
              style={{ background: "var(--primary)", color: "#fff" }}
            >
              <button
                onClick={() => scrollToSection("sec-mempelai")}
                aria-label="Mempelai"
              >
                <Users size={17} />
              </button>
              <button
                onClick={() => scrollToSection("sec-acara")}
                aria-label="Acara"
              >
                <CalendarDays size={17} />
              </button>
              <button
                onClick={() => scrollToSection("sec-galeri")}
                aria-label="Galeri"
              >
                <ImageIcon size={17} />
              </button>
              <button
                onClick={() => scrollToSection("sec-kado")}
                aria-label="Kado"
              >
                <Gift size={17} />
              </button>
              <button
                onClick={() => scrollToSection("sec-ucapan")}
                aria-label="Ucapan"
              >
                <MessageSquareHeart size={17} />
              </button>
            </nav>
          )}
        </div>
      )}
    </div>
  );
}
