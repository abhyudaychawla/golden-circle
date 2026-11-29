/**
 * Signed admin sessions. Works in both the Node runtime and the proxy (Web Crypto only).
 *
 * Cookie value: base64url(JSON {u, t, exp}) + "." + base64url(HMAC-SHA256)
 * signed with ADMIN_SESSION_TOKEN.
 *
 * Admins come from env:  ADMIN_<N>_USERNAME / ADMIN_<N>_PASSWORD   (N = 1..20)
 * Optional:              ADMIN_<N>_TIPSTER   e.g. "Pope of Gold"
 *   - A login with a tipster can only post and settle that tipster's plays.
 *   - A login without one can post as any tipster.
 * The legacy ADMIN_USERNAME / ADMIN_PASSWORD pair is still accepted.
 */

export const COOKIE = "admin_session";
const MAX_AGE = 60 * 60 * 24 * 7; // 7 days

export type Session = { u: string; t: string | null; exp: number };
type Admin = { username: string; password: string; tipster: string | null };

export function admins(): Admin[] {
  const out: Admin[] = [];
  const env = process.env;
  if (env.ADMIN_USERNAME && env.ADMIN_PASSWORD)
    out.push({ username: env.ADMIN_USERNAME, password: env.ADMIN_PASSWORD, tipster: env.ADMIN_TIPSTER || null });
  for (let n = 1; n <= 20; n++) {
    const u = env[`ADMIN_${n}_USERNAME`], p = env[`ADMIN_${n}_PASSWORD`];
    if (u && p) out.push({ username: u, password: p, tipster: env[`ADMIN_${n}_TIPSTER`] || null });
  }
  return out;
}

const enc = new TextEncoder();
const b64url = (buf: ArrayBuffer | Uint8Array) =>
  btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const fromB64url = (s: string) => {
  const b = atob(s.replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(b, (c) => c.charCodeAt(0));
};

async function hmac(data: string): Promise<string> {
  const secret = process.env.ADMIN_SESSION_TOKEN;
  if (!secret || secret.length < 16) throw new Error("ADMIN_SESSION_TOKEN missing or too short");
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return b64url(await crypto.subtle.sign("HMAC", key, enc.encode(data)));
}

/** Constant-time string compare. */
export function safeEqual(a: string, b: string): boolean {
  const x = enc.encode(a), y = enc.encode(b);
  let diff = x.length ^ y.length;
  for (let i = 0; i < Math.max(x.length, y.length); i++) diff |= (x[i] ?? 0) ^ (y[i] ?? 0);
  return diff === 0;
}

export function checkLogin(username: string, password: string): Admin | null {
  let hit: Admin | null = null;
  for (const a of admins()) {
    // evaluate every entry so timing doesn't reveal which usernames exist
    const ok = safeEqual(a.username, username) && safeEqual(a.password, password);
    if (ok && !hit) hit = a;
  }
  return hit;
}

export async function createSession(a: Admin): Promise<{ value: string; maxAge: number }> {
  const body = b64url(enc.encode(JSON.stringify({ u: a.username, t: a.tipster, exp: Date.now() + MAX_AGE * 1000 })));
  return { value: `${body}.${await hmac(body)}`, maxAge: MAX_AGE };
}

export async function readSession(value: string | undefined): Promise<Session | null> {
  if (!value) return null;
  const [body, sig] = value.split(".");
  if (!body || !sig) return null;
  try {
    if (!safeEqual(sig, await hmac(body))) return null;
    const s = JSON.parse(new TextDecoder().decode(fromB64url(body))) as Session;
    if (typeof s.u !== "string" || typeof s.exp !== "number" || s.exp < Date.now()) return null;
    // a login removed from env loses access even with a valid cookie
    if (!admins().some((a) => a.username === s.u)) return null;
    return s;
  } catch {
    return null;
  }
}
