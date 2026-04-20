"use server";

import { cookies } from "next/headers";

/**
 * Crée la session (Doit être async car c'est une Server Action)
 */
export async function createSession(session: any) {
  const cookieStore = await cookies(); // Utilise await ici aussi pour les versions récentes
  cookieStore.set("coge_session", JSON.stringify(session), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    path: "/",
  });
}

/**
 * Récupère la session
 */
export async function getSession() {
  const cookieStore = await cookies();
  const cookie = cookieStore.get("coge_session");
  return cookie ? JSON.parse(cookie.value) : null;
}

/**
 * Supprime la session
 */
export async function clearSession() {
  const cookieStore = await cookies();
  cookieStore.delete("coge_session");
}
