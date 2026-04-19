"use server";

import { cookies } from "next/headers";

export function createSession(session: any) {
  cookies().set("coge_session", JSON.stringify(session), {
    httpOnly: true,
    secure: true,
    path: "/",
  });
}

export function getSession() {
  const cookie = cookies().get("coge_session");
  return cookie ? JSON.parse(cookie.value) : null;
}

export function clearSession() {
  cookies().delete("coge_session");
}
