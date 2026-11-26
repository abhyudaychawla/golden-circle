import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Brown Jesus Gambles | The Golden Circle",
  description:
    "Value-betting record across football, tennis, NFL, CFB and NBA. Results in units, priced against the closing line.",
};

const sans = "var(--font-inter), sans-serif";

export default function GamblesPage() {
  return (
    <section className="bg-[#0a0a0a] min-h-screen pt-28 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-3">
          <span className="h-px w-8 bg-[#C9A96E]/40" />
          <span
            className="text-[#C9A96E] text-[10px] tracking-[0.36em] uppercase"
            style={{ fontFamily: sans }}
          >
            Sports Betting Record
          </span>
        </div>
        <h1
          className="text-white text-3xl md:text-4xl font-light mb-2"
          style={{ fontFamily: "var(--font-cormorant-garamond), serif" }}
        >
          Brown Jesus Gambles
        </h1>
        <p className="text-[#A0A0A0] text-sm mb-8 max-w-2xl" style={{ fontFamily: sans }}>
          Every bet logged, every result tracked. Results are shown in units and measured against the closing line.
        </p>
        <div className="border border-[#C9A96E]/15 rounded-xl overflow-hidden">
          <iframe
            src="/bjg/index.html"
            title="Brown Jesus Gambles dashboard"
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
