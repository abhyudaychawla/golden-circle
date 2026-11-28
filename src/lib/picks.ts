import { readFileSync } from "node:fs";
import path from "node:path";

export type Leg = { event: string; pick: string };
export type Pick = {
  id: number; date: string; sport: string; league: string; event: string;
  market: string; pick: string; odds: string; units: number; legs: Leg[];
};
export type Tipster = {
  name: string; focus: string; blurb: string; record: string; units: number;
  roi: number | null; streak: number; card: Pick[];
};
export type Feed = { generated: string; tipsters: Tipster[] };

/** Read the betting feed that `bjg.py publish` writes into public/bjg (build time). */
export function loadFeed(): Feed {
  try {
    return JSON.parse(readFileSync(path.join(process.cwd(), "public", "bjg", "picks.json"), "utf-8"));
  } catch {
    return { generated: "", tipsters: [] };
  }
}

export const SPORT: Record<string, string> = {
  football: "⚽ Football", tennis: "🎾 Tennis", nfl: "🏈 NFL", cfb: "🏟️ CFB", nba: "🏀 NBA",
};
export const signedUnits = (v: number) => (v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(v).toFixed(2) + "u";
