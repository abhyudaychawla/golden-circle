import Link from "next/link";
import AnimateIn from "@/components/AnimateIn";
import GuideStrip from "@/components/GuideStrip";
import { SPORT, signedUnits } from "@/lib/picks";
import { loadChapel } from "@/lib/chapel";

export const revalidate = 300;

const serif = "var(--font-cormorant-garamond)";
const sans = "var(--font-inter)";
const WHOP = "https://whop.com/joined/thegoldencircle/";

const tradingStats = [
  { value: "87.6%", label: "TP rate, aligned" },
  { value: "+5.2R", label: "Expectancy / trade" },
  { value: "2,185", label: "NQ sessions tested" },
];

function SectionLabel({ text }: { text: string }) {
  return (
    <div className="flex items-center justify-center gap-4">
      <span className="h-px w-8 bg-[#C9A96E]/40" />
      <span className="text-[#C9A96E] text-[10px] tracking-[0.36em] uppercase" style={{ fontFamily: sans }}>
        {text}
      </span>
      <span className="h-px w-8 bg-[#C9A96E]/40" />
    </div>
  );
}

function Stat({ value, label, tone }: { value: string; label: string; tone?: "up" }) {
  return (
    <div>
      <div
        className={`text-[clamp(1.5rem,3vw,2.1rem)] tabular-nums leading-none ${tone === "up" ? "text-[#7fd49a]" : "text-white"}`}
        style={{ fontFamily: serif, fontWeight: 500 }}
      >
        {value}
      </div>
      <div className="text-[#5A5A5A] text-[9px] tracking-[0.24em] uppercase mt-2" style={{ fontFamily: sans }}>
        {label}
      </div>
    </div>
  );
}

export default async function HomePage() {
  const feed = await loadChapel();
  const tipsters = feed.tipsters;
  const lead = tipsters.find((t) => t.record !== "0-0") ?? tipsters[0];
  const openPlays = tipsters.flatMap((t) => t.card.map((p) => ({ p, tipster: t.name })))
    .sort((a, b) => (a.p.date < b.p.date ? -1 : 1));

  return (
    <>
      {/* ══ HERO ══════════════════════════════════════════════════════ */}
      <section
        id="overview"
        className="relative flex flex-col items-center justify-center text-center px-6 pt-40 pb-20 overflow-hidden bg-[#0a0a0a]"
      >
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] rounded-full bg-[#C9A96E]/[0.05] blur-[140px]" />
        </div>
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#C9A96E]/40 to-transparent" />

        <div className="relative z-10 max-w-4xl mx-auto">
          <p className="animate-fade-in delay-100 text-[#C9A96E]/60 text-[10px] tracking-[0.42em] uppercase mb-8" style={{ fontFamily: sans }}>
            Markets&nbsp;&nbsp;·&nbsp;&nbsp;Sports&nbsp;&nbsp;·&nbsp;&nbsp;Data over noise
          </p>
          <h1 className="animate-fade-up delay-200 text-white leading-[0.95]" style={{ fontFamily: serif, fontWeight: 600 }}>
            <span className="block text-[clamp(3rem,9vw,7rem)]">Two models.</span>
            <span className="block text-[clamp(2.4rem,7vw,5.5rem)] italic" style={{ fontWeight: 400, color: "#C9A96E" }}>
              One standard.
            </span>
          </h1>
          <div className="animate-fade-in delay-400 flex items-center justify-center gap-3 my-9">
            <span className="h-px w-14 bg-[#C9A96E]/35" />
            <span className="text-[#C9A96E]/50 text-sm">◆</span>
            <span className="h-px w-14 bg-[#C9A96E]/35" />
          </div>
          <p className="animate-fade-in delay-400 text-[#8A8A8A] text-[15px] leading-relaxed max-w-2xl mx-auto" style={{ fontFamily: sans, fontWeight: 300 }}>
            A futures trading system built on nine years of session data, and a sports betting record priced against
            the sharp market. Both run on the same rule: every claim is backed by numbers you can check.
          </p>
        </div>
      </section>

      {/* ══ THE TWO MODELS ════════════════════════════════════════════ */}
      <section id="models" className="bg-[#0a0a0a] pb-28 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* El Dorado */}
          <AnimateIn>
            <div className="h-full border-t-2 border-[#C9A96E] bg-[#0f0f0f] p-9 md:p-12 flex flex-col">
              <p className="text-[#C9A96E] text-[9px] tracking-[0.34em] uppercase mb-5" style={{ fontFamily: sans }}>
                Model I · Trading
              </p>
              <h2 className="text-white text-[clamp(2rem,4vw,3rem)] leading-[1.02] mb-1" style={{ fontFamily: serif, fontWeight: 600 }}>
                TGC El Dorado
              </h2>
              <p className="text-[#C9A96E] italic text-[clamp(1.2rem,2.4vw,1.6rem)] mb-6" style={{ fontFamily: serif }}>
                Mean Reversion System
              </p>
              <p className="text-[#6A6A6A] text-sm leading-relaxed mb-8" style={{ fontFamily: sans, fontWeight: 300 }}>
                A time-defined overnight range, a five-step filter stack and two entry patterns for NQ, GC and ES futures.
                Seven modules from first concept to live entry.
              </p>
              <div className="grid grid-cols-3 gap-4 mb-10 border-y border-[#1C1C1C] py-6">
                {tradingStats.map((s) => <Stat key={s.label} {...s} />)}
              </div>
              <div className="mt-auto flex flex-col sm:flex-row gap-3">
                <Link
                  href="/el-dorado"
                  className="bg-[#C9A96E] text-[#0a0a0a] text-[11px] font-medium tracking-[0.24em] uppercase px-8 py-4 text-center hover:bg-white transition-colors duration-300"
                  style={{ fontFamily: sans }}
                >
                  Explore El Dorado →
                </Link>
                <a
                  href={WHOP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-[#2E2E2E] text-[#888] text-[11px] tracking-[0.24em] uppercase px-8 py-4 text-center hover:border-[#C9A96E]/50 hover:text-white transition-all duration-300"
                  style={{ fontFamily: sans }}
                >
                  Get Access on Whop
                </a>
              </div>
            </div>
          </AnimateIn>

          {/* Parlay Chapel */}
          <AnimateIn delay={100}>
            <div className="h-full border-t-2 border-[#C9A96E] bg-[#0f0f0f] p-9 md:p-12 flex flex-col">
              <p className="text-[#C9A96E] text-[9px] tracking-[0.34em] uppercase mb-5" style={{ fontFamily: sans }}>
                Model II · Sports betting
              </p>
              <h2 className="text-white text-[clamp(2rem,4vw,3rem)] leading-[1.02] mb-1" style={{ fontFamily: serif, fontWeight: 600 }}>
                The Parlay Chapel
              </h2>
              <p className="text-[#C9A96E] italic text-[clamp(1.2rem,2.4vw,1.6rem)] mb-6" style={{ fontFamily: serif }}>
                {tipsters.length ? tipsters.map((t) => t.name).join(" & ") : "Value betting"}
              </p>
              <p className="text-[#6A6A6A] text-sm leading-relaxed mb-8" style={{ fontFamily: sans, fontWeight: 300 }}>
                Football, tennis, NFL, college football and NBA. Every pick is posted before the game, priced against the
                sharp market and tracked to the closing line, wins and losses alike.
              </p>
              <div className="grid grid-cols-3 gap-4 mb-10 border-y border-[#1C1C1C] py-6">
                <Stat value={lead && lead.record !== "0-0" ? lead.record : "–"} label="Record" />
                <Stat value={lead ? signedUnits(lead.units) : "–"} label="Profit (units)" tone={lead && lead.units > 0 ? "up" : undefined} />
                <Stat value={String(openPlays.length)} label="Open plays" />
              </div>
              <div className="mt-auto flex flex-col sm:flex-row gap-3">
                <Link
                  href="/chapel"
                  className="bg-[#C9A96E] text-[#0a0a0a] text-[11px] font-medium tracking-[0.24em] uppercase px-8 py-4 text-center hover:bg-white transition-colors duration-300"
                  style={{ fontFamily: sans }}
                >
                  See Today&apos;s Plays →
                </Link>
                <Link
                  href="/chapel#record"
                  className="border border-[#2E2E2E] text-[#888] text-[11px] tracking-[0.24em] uppercase px-8 py-4 text-center hover:border-[#C9A96E]/50 hover:text-white transition-all duration-300"
                  style={{ fontFamily: sans }}
                >
                  Full Record
                </Link>
              </div>
            </div>
          </AnimateIn>
        </div>

        {/* Open plays strip */}
        {openPlays.length > 0 && (
          <div className="max-w-6xl mx-auto mt-6">
            <AnimateIn>
              <div className="border border-[#1C1C1C] bg-[#0d0d0d] px-6 py-5 flex flex-col md:flex-row md:items-center gap-4">
                <span className="flex-none text-[#C9A96E] text-[9px] tracking-[0.34em] uppercase" style={{ fontFamily: sans }}>
                  ● On the card
                </span>
                <div className="flex-1 flex flex-wrap gap-x-8 gap-y-3">
                  {openPlays.slice(0, 3).map(({ p, tipster }) => (
                    <Link key={p.id} href="/chapel" className="group flex items-baseline gap-3" style={{ fontFamily: sans }}>
                      <span className="text-white text-sm group-hover:text-[#C9A96E] transition-colors">
                        {p.legs.length ? `${p.legs.length}-leg parlay` : p.pick}
                      </span>
                      <span className="text-[#C9A96E] text-sm tabular-nums">{p.odds}</span>
                      <span className="text-[#555] text-[10px] tracking-[0.18em] uppercase">
                        {p.legs.length ? tipster : SPORT[p.sport]?.split(" ")[1] ?? tipster}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </AnimateIn>
          </div>
        )}
      </section>

      {/* ══ JOIN ══════════════════════════════════════════════════════ */}
      <section id="access" className="relative bg-[#0d0d0d] py-28 px-6 overflow-hidden border-t border-[#1A1A1A]">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] rounded-full bg-[#C9A96E]/[0.06] blur-[110px]" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <AnimateIn>
            <SectionLabel text="Join The Circle" />
            <h2 className="mt-8 text-white text-[clamp(2rem,5vw,3.6rem)] leading-[1.06]" style={{ fontFamily: serif, fontWeight: 600 }}>
              Course, alerts and picks.{" "}
              <em className="italic" style={{ color: "#C9A96E", fontWeight: 400 }}>One circle.</em>
            </h2>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={WHOP}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#C9A96E] text-[#0a0a0a] text-[11px] font-medium tracking-[0.24em] uppercase px-10 py-4 hover:bg-white transition-colors duration-300"
                style={{ fontFamily: sans }}
              >
                Get Access on Whop →
              </a>
              <a
                href="https://discord.gg/dX7Ghutmeu"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-[#2E2E2E] text-[#888] text-[11px] tracking-[0.24em] uppercase px-10 py-4 hover:border-[#C9A96E]/50 hover:text-white transition-all duration-300"
                style={{ fontFamily: sans }}
              >
                Join the Discord
              </a>
            </div>
            <p className="text-[#5A5A5A] text-sm mt-12 mb-4" style={{ fontFamily: sans }}>
              Get the full Mean Reversion Student Guide delivered to your inbox, free.
            </p>
            <GuideStrip />
            <p className="text-[#444] text-[10px] mt-10" style={{ fontFamily: sans }}>
              18+. Trading and betting involve risk. Nothing here is financial or betting advice.
            </p>
          </AnimateIn>
        </div>
      </section>
    </>
  );
}
