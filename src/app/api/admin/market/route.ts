import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/adminAuth";
import fs from "fs";
import path from "path";

const dataPath = path.join(process.cwd(), "src/data/market.json");

/** Full admins only (tipster-bound logins can't edit site data). */
async function isAuthorised(): Promise<boolean> {
  const s = await getAdminSession();
  return !!s && !s.t;
}

export async function GET() {
  const raw = fs.readFileSync(dataPath, "utf-8");
  return NextResponse.json(JSON.parse(raw));
}

export async function POST(request: Request) {
  if (!(await isAuthorised())) {
    return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  }

  const body = await request.json();
  const allowed = ["bias", "checklist", "riskState", "notes", "featuredPost"];
  const current = JSON.parse(fs.readFileSync(dataPath, "utf-8"));

  for (const key of allowed) {
    if (key in body) current[key] = body[key];
  }
  current.updatedAt = new Date().toISOString();

  fs.writeFileSync(dataPath, JSON.stringify(current, null, 2));
  return NextResponse.json(current);
}
