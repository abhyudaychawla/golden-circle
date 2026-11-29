import type { Metadata } from "next";
import { SPORT, signedUnits as signed, type Pick } from "@/lib/picks";
import { loadChapel } from "@/lib/chapel";
import { bookName } from "@/lib/plays";
import CopyLink from "@/components/CopyLink";

// admin posts revalidate this page immediately; this is only a fallback
export const revalidate = 300;

export const metadata: Metadata = {
  title: "The Parlay Chapel | The Golden Circle",
  description:
    "Two tipsters, every bet on the record. Brown Jesus on football, tennis and American football; Pope of Gold on basketball. Results in units.",
};

const sans = "var(--font-inter), sans-serif";
const serif = "var(--font-cormorant-garamond), serif";

const initials = (n: string) =>
  n.split(/\s+/).filter((w) => !/^(of|the)$/i.test(w)).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
const day = (d: string) =>
  new Date(d + "T12:00:00").toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });

function Label({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-4 mb-3">
      <span className="h-px w-8 bg-[#C9A96E]/40" />
      <span className="text-[#C9A96E] text-[10px] tracking-[0.36em] uppercase" style={{ fontFamily: sans }}>
        {text}
      </span>
    </div>
  );
}

function PickCard({ p, tipster }: { p: Pick; tipster: string }) {
  const parlay = p.legs.length > 0;
  return (
    <article className="relative border border-[#C9A96E]/20 bg-gradient-to-b from-[#C9A96E]/[0.07] to-transparent rounded-xl p-5 flex flex-col gap-3 hover:border-[#C9A96E]/50 transition-colors">
      <div className="flex items-center justify-between gap-3 text-[10px] tracking-[0.2em] uppercase" style={{ fontFamily: sans }}>
        <span className="text-[#C9A96E]">{parlay ? `${p.legs.length}-leg parlay` : SPORT[p.sport] ?? p.sport}</span>
        <span className="text-[#6b6b6b]">{day(p.date)}</span>
      </div>
      {parlay ? (
        <ul className="flex flex-col gap-2">
          {p.legs.map((l, i) => (
            <li key={i} className="flex flex-col">
              <span className="text-white text-[15px]" style={{ fontFamily: sans }}>{l.pick}</span>
              <span className="text-[#808080] text-xs" style={{ fontFamily: sans }}>{l.event}</span>
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex flex-col">
          <span className="text-white text-xl font-light" style={{ fontFamily: serif }}>{p.pick}</span>
          <span className="text-[#808080] text-xs mt-1" style={{ fontFamily: sans }}>
            {p.event}{p.league ? ` · ${p.league}` : ""}
          </span>
        </div>
      )}
      {p.notes && <p className="text-[#A0A0A0] text-xs leading-relaxed" style={{ fontFamily: sans }}>{p.notes}</p>}
      <div className="mt-auto pt-3 border-t border-[#C9A96E]/10 flex items-end justify-between" style={{ fontFamily: sans }}>
        <div>
          <div className="text-[#C9A96E] text-2xl font-medium tabular-nums">{p.odds}</div>
          <div className="text-[#6b6b6b] text-[10px] tracking-[0.2em] uppercase">{p.units}u · {tipster}</div>
        </div>
        <span className="text-[10px] tracking-[0.2em] uppercase text-[#0a0a0a] bg-[#C9A96E] px-2.5 py-1 rounded-full">Live</span>
      </div>
      {p.link && (
        <div className="flex gap-2" style={{ fontFamily: sans }}>
          <a
            href={p.link}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="flex-1 text-center text-[11px] tracking-[0.16em] uppercase text-[#0a0a0a] bg-[#C9A96E] hover:bg-white transition-colors rounded-lg py-2"
          >
            Bet on {bookName(p.link)} ↗
          </a>
          <CopyLink
            url={p.link}
            className="text-[11px] tracking-[0.16em] uppercase text-[#C9A96E] border border-[#C9A96E]/40 hover:border-[#C9A96E] rounded-lg px-3 py-2 transition-colors"
          />
        </div>
      )}
    </article>
  );
}

export default async function ChapelPage() {
  const feed = await loadChapel();
  const card = feed.tipsters.flatMap((t) => t.card.map((p) => ({ p, tipster: t.name })));
  card.sort((a, b) => (a.p.date < b.p.date ? -1 : 1));

  return (
    <section className="bg-[#0a0a0a] min-h-screen pt-28 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        {/* Hero */}
        <Label text="Picks · Parlays · Receipts" />
        <h1 className="text-white text-4xl md:text-5xl font-light mb-3" style={{ fontFamily: serif }}>
          The Parlay <span className="text-[#C9A96E] italic">Chapel</span>
        </h1>
        <p className="text-[#A0A0A0] text-sm mb-10 max-w-2xl" style={{ fontFamily: sans }}>
          Two tipsters, one congregation. Every pick goes on the board before kick-off and stays there, wins and losses alike,
          in units and measured against the closing line.
        </p>

        {/* Tipsters */}
        <div className="grid md:grid-cols-2 gap-5 mb-14">
          {feed.tipsters.map((t) => (
            <div key={t.name} className="border border-[#C9A96E]/15 rounded-xl p-6 flex gap-5 items-start bg-[#111]">
              <div
                className="flex-none w-14 h-14 rounded-full grid place-items-center text-[#0a0a0a] font-semibold tracking-wider"
                style={{ fontFamily: sans, background: "linear-gradient(135deg,#e6cf9a,#b8904f)" }}
              >
                {initials(t.name)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline justify-between gap-3 flex-wrap">
                  <h2 className="text-white text-2xl font-light" style={{ fontFamily: serif }}>{t.name}</h2>
                  <span className="text-[#C9A96E] text-[10px] tracking-[0.24em] uppercase" style={{ fontFamily: sans }}>{t.focus}</span>
                </div>
                <p className="text-[#808080] text-sm mt-1 mb-4" style={{ fontFamily: sans }}>{t.blurb}</p>
                <div className="grid grid-cols-3 gap-3" style={{ fontFamily: sans }}>
                  {[
                    ["Record", t.record === "0-0" ? "–" : t.record],
                    ["Profit", t.record === "0-0" ? "–" : signed(t.units)],
                    ["On the card", String(t.card.length)],
                  ].map(([l, v]) => (
                    <div key={l}>
                      <div className="text-[#6b6b6b] text-[9px] tracking-[0.24em] uppercase">{l}</div>
                      <div className={`text-lg tabular-nums ${l === "Profit" && t.units > 0 ? "text-[#7fd49a]" : "text-white"}`}>{v}</div>
                    </div>
                  ))}
                </div>
                {t.streak >= 3 && (
                  <div className="mt-3 inline-block text-[10px] tracking-[0.2em] uppercase text-[#C9A96E] border border-[#C9A96E]/40 rounded-full px-3 py-1" style={{ fontFamily: sans }}>
                    🔥 {t.streak} straight winners
                  </div>
                )}
                {t.record === "0-0" && t.card.length === 0 && (
                  <div className="mt-3 text-[11px] text-[#6b6b6b]" style={{ fontFamily: sans }}>First sermon coming soon.</div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* On the card */}
        <Label text="On the card" />
        <div className="flex items-baseline justify-between flex-wrap gap-2 mb-6">
          <h2 className="text-white text-3xl font-light" style={{ fontFamily: serif }}>Current plays</h2>
          {feed.generated && (
            <span className="text-[#6b6b6b] text-[11px]" style={{ fontFamily: sans }}>Updated {feed.generated}</span>
          )}
        </div>
        {card.length ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
            {card.map(({ p, tipster }) => <PickCard key={p.id} p={p} tipster={tipster} />)}
          </div>
        ) : (
          <div className="border border-dashed border-[#C9A96E]/20 rounded-xl p-8 text-center text-[#808080] text-sm mb-14" style={{ fontFamily: sans }}>
            No open plays right now. New picks go up the night before.
          </div>
        )}

        {/* Full record */}
        <div id="record" className="scroll-mt-28" />
        <Label text="The record" />
        <h2 className="text-white text-3xl font-light mb-6" style={{ fontFamily: serif }}>Every bet, settled</h2>
        <div className="border border-[#C9A96E]/15 rounded-xl overflow-hidden">
          <iframe
            src="/bjg/index.html"
            title="The Parlay Chapel record"
            className="w-full block"
            style={{ height: "calc(100vh - 140px)", minHeight: 720, border: 0 }}
            loading="lazy"
          />
        </div>
        <p className="text-[#6b6b6b] text-[11px] mt-4" style={{ fontFamily: sans }}>
          18+. For entertainment and education only, not financial or betting advice. Please gamble responsibly.
        </p>
      </div>
    </section>
  );
}
