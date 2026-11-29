/** Helpers shared by the admin panel, the plays API and the public Chapel page. */

export const TIPSTERS = ["Brown Jesus", "Pope of Gold"] as const;
export const SPORTS = ["nba", "nfl", "cfb", "football", "tennis", "ncaab", "nhl", "mlb", "other"] as const;
export const RESULTS = ["open", "W", "L", "P", "V"] as const;

const BOOKS: [RegExp, string][] = [
  [/hardrock/i, "Hard Rock"],
  [/kalshi/i, "Kalshi"],
  [/polymarket/i, "Polymarket"],
  [/draftkings/i, "DraftKings"],
  [/fanduel/i, "FanDuel"],
  [/betmgm/i, "BetMGM"],
  [/caesars|williamhill/i, "Caesars"],
  [/espnbet|thescore/i, "ESPN Bet"],
  [/fanatics/i, "Fanatics"],
  [/betrivers/i, "BetRivers"],
  [/prizepicks/i, "PrizePicks"],
  [/underdog/i, "Underdog"],
  [/novig/i, "Novig"],
  [/prophetx/i, "ProphetX"],
];

/** "Hard Rock", "Kalshi"… from a bet link, or the bare hostname. */
export function bookName(link: string | null | undefined): string | null {
  if (!link) return null;
  try {
    const host = new URL(link).hostname.replace(/^www\./, "");
    return BOOKS.find(([re]) => re.test(host))?.[1] ?? host;
  } catch {
    return null;
  }
}

/** Only plain http(s) links are stored; anything else is rejected. */
export function cleanLink(raw: unknown): string | null {
  if (typeof raw !== "string" || !raw.trim()) return null;
  try {
    const u = new URL(raw.trim());
    return u.protocol === "https:" || u.protocol === "http:" ? u.toString().slice(0, 1000) : null;
  } catch {
    return null;
  }
}

/** "+150" / "-110" / "150" → canonical American string, or null if not valid. */
export function cleanOdds(raw: unknown): string | null {
  const s = String(raw ?? "").trim().replace(/\s/g, "");
  const m = s.match(/^([+-]?)(\d{3,5})$/);
  if (!m) return null;
  const n = Number(m[2]);
  if (n < 100) return null;
  return (m[1] === "-" ? "-" : "+") + n;
}

export const decimal = (american: string) => {
  const n = Number(american);
  return n > 0 ? 1 + n / 100 : 1 + 100 / Math.abs(n);
};

/** Profit in units for a settled play. */
export function playUnits(p: { result: string; odds: string; units: number }): number {
  if (p.result === "W") return p.units * (decimal(p.odds) - 1);
  if (p.result === "L") return -p.units;
  return 0;
}
