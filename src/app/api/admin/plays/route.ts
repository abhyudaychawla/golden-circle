import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/adminAuth";
import { TIPSTERS, SPORTS, RESULTS, cleanLink, cleanOdds } from "@/lib/plays";

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const unauthorized = () => NextResponse.json({ error: "Unauthorized" }, { status: 401 });
const bad = (error: string) => NextResponse.json({ error }, { status: 400 });

/** List plays. A tipster-bound login only sees its own. */
export async function GET() {
  const s = await getAdminSession();
  if (!s) return unauthorized();
  const items = await prisma.play.findMany({
    where: s.t ? { tipster: s.t } : undefined,
    orderBy: [{ eventDate: "desc" }, { createdAt: "desc" }],
    take: 300,
  });
  return NextResponse.json({ items, me: { username: s.u, tipster: s.t }, tipsters: s.t ? [s.t] : TIPSTERS });
}

/** Post a new play. */
export async function POST(request: Request) {
  const s = await getAdminSession();
  if (!s) return unauthorized();
  const b = await request.json().catch(() => null);
  if (!b) return bad("Invalid body");

  const tipster = s.t ?? str(b.tipster, 60);
  if (!(TIPSTERS as readonly string[]).includes(tipster)) return bad("Unknown tipster");
  const sport = str(b.sport, 20);
  if (!(SPORTS as readonly string[]).includes(sport)) return bad("Unknown sport");
  const event = str(b.event, 160), pick = str(b.pick, 300);
  if (!event || !pick) return bad("Event and pick are required");
  const odds = cleanOdds(b.odds);
  if (!odds) return bad("Odds must be American, e.g. +150 or -110");
  const units = Number(b.units);
  if (!(units > 0 && units <= 10)) return bad("Units must be between 0 and 10");
  const eventDate = new Date(str(b.eventDate, 30) || Date.now());
  if (isNaN(+eventDate)) return bad("Bad date");
  const rawLink = str(b.betLink, 1000);
  const betLink = cleanLink(rawLink);
  if (rawLink && !betLink) return bad("Bet link must start with https://");

  const play = await prisma.play.create({
    data: {
      tipster, sport, event, pick, odds, units, eventDate, betLink,
      league: str(b.league, 80) || null,
      notes: str(b.notes, 500) || null,
      postedBy: s.u,
    },
  });
  revalidatePath("/chapel");
  revalidatePath("/");
  return NextResponse.json(play);
}

/** Settle or edit a play: { id, result?, betLink?, odds?, units? } */
export async function PATCH(request: Request) {
  const s = await getAdminSession();
  if (!s) return unauthorized();
  const b = await request.json().catch(() => null);
  const id = str(b?.id, 40);
  if (!id) return bad("id required");
  const play = await prisma.play.findUnique({ where: { id } });
  if (!play || (s.t && play.tipster !== s.t)) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const data: Record<string, unknown> = {};
  if (b.result !== undefined) {
    if (!(RESULTS as readonly string[]).includes(b.result)) return bad("Bad result");
    data.result = b.result;
    data.settledAt = b.result === "open" ? null : new Date();
  }
  if (b.betLink !== undefined) {
    const l = cleanLink(b.betLink);
    if (b.betLink && !l) return bad("Bet link must start with https://");
    data.betLink = l;
  }
  if (b.odds !== undefined) {
    const o = cleanOdds(b.odds);
    if (!o) return bad("Bad odds");
    data.odds = o;
  }
  if (b.units !== undefined) {
    const u = Number(b.units);
    if (!(u > 0 && u <= 10)) return bad("Bad units");
    data.units = u;
  }

  const updated = await prisma.play.update({ where: { id }, data });
  revalidatePath("/chapel");
  revalidatePath("/");
  return NextResponse.json(updated);
}

export async function DELETE(request: Request) {
  const s = await getAdminSession();
  if (!s) return unauthorized();
  const id = new URL(request.url).searchParams.get("id") ?? "";
  const play = await prisma.play.findUnique({ where: { id } });
  if (!play || (s.t && play.tipster !== s.t)) return NextResponse.json({ error: "Not found" }, { status: 404 });
  await prisma.play.delete({ where: { id } });
  revalidatePath("/chapel");
  revalidatePath("/");
  return NextResponse.json({ success: true });
}
