"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import CopyLink from "@/components/CopyLink";
import { SPORTS, bookName, playUnits } from "@/lib/plays";

type Play = {
  id: string; tipster: string; sport: string; league: string | null; event: string; pick: string;
  odds: string; units: number; eventDate: string; betLink: string | null; notes: string | null;
  result: string; postedBy: string; createdAt: string;
};

const serif = "var(--font-cormorant-garamond), Georgia, serif";
const input =
  "w-full bg-[#1B2A4A] border border-[#C9A96E]/20 rounded-xl px-3.5 py-2.5 text-white text-sm placeholder-[#8A95A5]/50 focus:outline-none focus:border-[#C9A96E]/50";
const label = "block text-[#8A95A5] text-[10px] uppercase tracking-widest mb-1.5";
const SPORT_LABEL: Record<string, string> = {
  nba: "NBA", nfl: "NFL", cfb: "College football", football: "Soccer", tennis: "Tennis",
  ncaab: "College basketball", nhl: "NHL", mlb: "MLB", other: "Other",
};
const RESULT_STYLE: Record<string, string> = {
  open: "bg-blue-500/10 text-blue-300 border-blue-500/20",
  W: "bg-green-500/10 text-green-400 border-green-500/20",
  L: "bg-red-500/10 text-red-400 border-red-500/20",
  P: "bg-zinc-500/10 text-zinc-300 border-zinc-500/20",
  V: "bg-zinc-500/10 text-zinc-400 border-zinc-500/20",
};
const today = () => new Date().toLocaleDateString("en-CA");

const blank = (tipster: string) => ({
  tipster, sport: tipster === "Pope of Gold" ? "nba" : "nfl", league: "", event: "", pick: "",
  odds: "", units: "0.5", eventDate: today(), betLink: "", notes: "",
});

export default function PlaysAdmin() {
  const router = useRouter();
  const [plays, setPlays] = useState<Play[]>([]);
  const [tipsters, setTipsters] = useState<string[]>([]);
  const [me, setMe] = useState<{ username: string; tipster: string | null } | null>(null);
  const [form, setForm] = useState(blank("Pope of Gold"));
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function load(resetForm = false) {
    const res = await fetch("/api/admin/plays", { credentials: "include" });
    if (res.status === 401) return router.push("/admin/login");
    const data = await res.json();
    setPlays(data.items);
    setTipsters(data.tipsters);
    setMe(data.me);
    if (resetForm) setForm(blank(data.me.tipster ?? data.tipsters.at(-1)));
  }

  useEffect(() => {
    load(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const set = (k: keyof ReturnType<typeof blank>) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);
    const res = await fetch("/api/admin/plays", {
      method: "POST", credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, eventDate: form.eventDate + "T12:00:00" }),
    });
    setBusy(false);
    if (!res.ok) return setError((await res.json()).error || "Could not post the play.");
    setForm((f) => ({ ...blank(f.tipster), sport: f.sport, league: f.league, eventDate: f.eventDate }));
    load();
  }

  async function patch(id: string, body: Record<string, unknown>) {
    const res = await fetch("/api/admin/plays", {
      method: "PATCH", credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...body }),
    });
    if (!res.ok) alert((await res.json()).error || "Update failed");
    load();
  }

  async function remove(p: Play) {
    if (!confirm(`Delete "${p.pick}"? This can't be undone.`)) return;
    await fetch(`/api/admin/plays?id=${encodeURIComponent(p.id)}`, { method: "DELETE", credentials: "include" });
    load();
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
  }

  const open = plays.filter((p) => p.result === "open");
  const settled = plays.filter((p) => p.result !== "open");
  const book = bookName(form.betLink);

  return (
    <div className="min-h-screen bg-[#0D1521] text-white">
      <header className="sticky top-0 z-30 border-b border-[#C9A96E]/10 bg-[#0D1521]/95 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
          <div>
            <span className="text-[#C9A96E] text-lg font-light" style={{ fontFamily: serif }}>The Parlay Chapel</span>
            <p className="text-[#8A95A5] text-[10px] tracking-widest uppercase">
              Admin · {me ? `${me.username}${me.tipster ? ` · ${me.tipster}` : ""}` : "…"}
            </p>
          </div>
          <nav className="flex items-center gap-2 text-sm">
            {me && !me.tipster && (
              <Link href="/admin" className="text-[#8A95A5] hover:text-white px-3 py-2 rounded-lg border border-white/10">Leads</Link>
            )}
            <Link href="/chapel" className="text-[#8A95A5] hover:text-white px-3 py-2 rounded-lg border border-white/10">View Chapel ↗</Link>
            <button onClick={logout} className="text-[#8A95A5] hover:text-red-400 px-3 py-2 rounded-lg border border-white/10">Sign out</button>
          </nav>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-10 grid lg:grid-cols-[380px_1fr] gap-8 items-start">
        {/* New play */}
        <form onSubmit={submit} className="bg-[#1B2A4A]/40 border border-[#C9A96E]/20 rounded-2xl p-6 space-y-4 lg:sticky lg:top-24">
          <h1 className="text-2xl font-light" style={{ fontFamily: serif }}>Post a play</h1>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={label}>Tipster</label>
              <select value={form.tipster} onChange={set("tipster")} disabled={!!me?.tipster} className={input}>
                {tipsters.map((t) => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className={label}>Sport</label>
              <select value={form.sport} onChange={set("sport")} className={input}>
                {SPORTS.map((s) => <option key={s} value={s}>{SPORT_LABEL[s]}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className={label}>Game</label>
            <input value={form.event} onChange={set("event")} required placeholder="Thunder @ Bucks" className={input} />
          </div>
          <div>
            <label className={label}>Pick</label>
            <input value={form.pick} onChange={set("pick")} required placeholder="Bucks ML  ·  or a parlay: Nuggets ML + Sixers ML" className={input} />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className={label}>Odds</label>
              <input value={form.odds} onChange={set("odds")} required placeholder="+150" inputMode="numeric" className={input} />
            </div>
            <div>
              <label className={label}>Units</label>
              <input value={form.units} onChange={set("units")} required type="number" step="0.05" min="0.05" max="10" className={input} />
            </div>
            <div>
              <label className={label}>Date</label>
              <input value={form.eventDate} onChange={set("eventDate")} type="date" className={input} />
            </div>
          </div>

          <div>
            <label className={label}>League (optional)</label>
            <input value={form.league} onChange={set("league")} placeholder="NBA Cup" className={input} />
          </div>

          <div>
            <label className={label}>Bet link (optional)</label>
            <input value={form.betLink} onChange={set("betLink")} placeholder="Paste a Hard Rock, Kalshi or other bet link" className={input} />
            {book && <p className="text-[#C9A96E] text-[11px] mt-1.5">Detected: {book}</p>}
          </div>

          <div>
            <label className={label}>Notes (optional)</label>
            <textarea value={form.notes} onChange={set("notes")} rows={2} placeholder="Why we like it" className={input} />
          </div>

          {error && <div className="bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-2.5 text-red-400 text-sm">{error}</div>}

          <button disabled={busy} className="w-full bg-[#C9A96E] text-[#1B2A4A] font-medium py-3 rounded-xl hover:bg-white transition-colors disabled:opacity-50 text-sm">
            {busy ? "Posting…" : "Post to the Chapel"}
          </button>
          <p className="text-[#8A95A5] text-[11px]">Plays show on /chapel straight away. Settle them here once the game is over.</p>
        </form>

        {/* Lists */}
        <div className="space-y-10 min-w-0">
          <Section title={`On the card (${open.length})`} empty="No open plays.">
            {open.map((p) => <Row key={p.id} p={p} patch={patch} remove={remove} />)}
          </Section>
          <Section title={`Settled (${settled.length})`} empty="Nothing settled yet.">
            {settled.map((p) => <Row key={p.id} p={p} patch={patch} remove={remove} />)}
          </Section>
          <p className="text-[#8A95A5] text-[11px]">
            Plays logged with the BJG engine (bets.csv) still appear on the Chapel as before; this list only holds plays posted here.
          </p>
        </div>
      </div>
    </div>
  );
}

function Section({ title, empty, children }: { title: string; empty: string; children: React.ReactNode[] }) {
  return (
    <section>
      <h2 className="text-white text-xl font-light mb-3" style={{ fontFamily: serif }}>{title}</h2>
      <div className="bg-[#1B2A4A]/30 rounded-2xl border border-[#C9A96E]/10 divide-y divide-[#C9A96E]/5">
        {children.length ? children : <div className="text-center py-10 text-[#8A95A5] text-sm">{empty}</div>}
      </div>
    </section>
  );
}

function Row({ p, patch, remove }: { p: Play; patch: (id: string, b: Record<string, unknown>) => void; remove: (p: Play) => void }) {
  const book = bookName(p.betLink);
  const u = playUnits(p);
  const btn = "text-xs px-2.5 py-1 rounded-lg border border-white/10 hover:border-[#C9A96E]/50 text-[#8A95A5] hover:text-white";
  return (
    <div className="px-5 py-4 flex flex-col gap-2">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="text-white text-[15px]">{p.pick}</div>
          <div className="text-[#8A95A5] text-xs">
            {p.event}{p.league ? ` · ${p.league}` : ""} · {new Date(p.eventDate).toLocaleDateString()} · {p.tipster}
          </div>
        </div>
        <div className="text-right shrink-0">
          <div className="text-[#C9A96E] tabular-nums">{p.odds}</div>
          <div className="text-[#8A95A5] text-xs">{p.units}u{p.result !== "open" && ` · ${u >= 0 ? "+" : ""}${u.toFixed(2)}u`}</div>
        </div>
      </div>
      <div className="flex items-center gap-2 flex-wrap">
        <span className={`text-[10px] px-2 py-0.5 rounded-full border ${RESULT_STYLE[p.result]}`}>{p.result === "open" ? "Open" : p.result}</span>
        {p.betLink && (
          <>
            <a href={p.betLink} target="_blank" rel="noopener noreferrer nofollow" className={btn}>{book} ↗</a>
            <CopyLink url={p.betLink} className={btn} />
          </>
        )}
        <span className="flex-1" />
        {(["W", "L", "P", "V"] as const).map((r) => (
          <button key={r} onClick={() => patch(p.id, { result: r })} className={`${btn} ${p.result === r ? "border-[#C9A96E] text-white" : ""}`}>
            {{ W: "Won", L: "Lost", P: "Push", V: "Void" }[r]}
          </button>
        ))}
        {p.result !== "open" && <button onClick={() => patch(p.id, { result: "open" })} className={btn}>Reopen</button>}
        <button
          onClick={() => {
            const l = prompt("Bet link (leave empty to remove):", p.betLink ?? "");
            if (l !== null) patch(p.id, { betLink: l });
          }}
          className={btn}
        >
          {p.betLink ? "Edit link" : "Add link"}
        </button>
        <button onClick={() => remove(p)} className={`${btn} hover:text-red-400 hover:border-red-500/30`}>Delete</button>
      </div>
    </div>
  );
}
