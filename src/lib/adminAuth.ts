import { cookies } from "next/headers";
import { COOKIE, readSession, type Session } from "./session";

export async function getAdminSession(): Promise<Session | null> {
  const cookieStore = await cookies();
  return readSession(cookieStore.get(COOKIE)?.value);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  return (await getAdminSession()) !== null;
}
