import { prisma } from "./prisma";
import { loadFeed, type Feed, type Pick, type Tipster } from "./picks";
import { playUnits } from "./plays";

/**
 * The Chapel feed = the BJG engine's picks.json (build time) + plays posted from
 * the admin panel (database, read per request). Records and units combine both.
 */
export async function loadChapel(): Promise<Feed> {
  const feed = loadFeed();
  let plays: Awaited<ReturnType<typeof prisma.play.findMany>> = [];
  try {
    plays = await prisma.play.findMany({ orderBy: { eventDate: "asc" } });
  } catch (e) {
    console.error("chapel: could not read plays", e);
    return feed;
  }
  if (!plays.length) return feed;

  const tipsters: Tipster[] = feed.tipsters.map((t) => ({ ...t, card: [...t.card] }));
  const byName = new Map(tipsters.map((t) => [t.name, t]));

  for (const name of new Set(plays.map((p) => p.tipster))) {
    let t = byName.get(name);
    if (!t) {
      t = { name, focus: "", blurb: "", record: "0-0", units: 0, roi: null, streak: 0, card: [] };
      tipsters.push(t);
      byName.set(name, t);
    }
    const mine = plays.filter((p) => p.tipster === name);
    const done = mine.filter((p) => ["W", "L", "P"].includes(p.result));

    const [w0, l0] = t.record.split("-").map(Number);
    const w = w0 + done.filter((p) => p.result === "W").length;
    const l = l0 + done.filter((p) => p.result === "L").length;
    t.record = `${w}-${l}`;

    // ROI needs total staked; derive the feed's staked from its units and roi when possible
    const feedStaked = t.roi ? t.units / t.roi : null;
    t.units = +(t.units + done.reduce((s, p) => s + playUnits(p), 0)).toFixed(2);
    const staked = done.reduce((s, p) => s + p.units, 0);
    if (feedStaked !== null || staked) t.roi = +(t.units / ((feedStaked ?? 0) + staked)).toFixed(4);

    // streak: newest settled plays first; if all of them are wins, the feed's streak carries on
    const recent = done.filter((p) => p.result !== "P").sort((a, b) => +(b.settledAt ?? b.eventDate) - +(a.settledAt ?? a.eventDate));
    const run = recent.findIndex((p) => p.result !== "W");
    t.streak = run === -1 ? recent.length + t.streak : run;

    for (const p of mine.filter((p) => p.result === "open")) {
      const pick: Pick = {
        id: p.id,
        date: p.eventDate.toISOString().slice(0, 10),
        sport: p.sport,
        league: p.league ?? "",
        event: p.event,
        market: "PLAY",
        pick: p.pick,
        odds: p.odds,
        units: p.units,
        legs: [],
        link: p.betLink,
        notes: p.notes,
      };
      t.card.push(pick);
    }
  }
  return { ...feed, tipsters };
}
