import { NextResponse } from "next/server";
import { CogeMail } from "@/utils/mails/CogeMail";
import { deleteOTP, getOTP, setOTP } from "@/utils/auth/otp";
import { Coge } from "@/utils/services/coge/Coge";
import { clearSession, createSession, getSession } from "@/utils/auth/cogeAuth";

export async function POST(req: Request) {
  try {
    const { email, slug } = await req.json();

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    setOTP(email, slug, otp);

    const mail = new CogeMail();
    await mail.sendOTP(email, otp);

    return NextResponse.json({ message: "OTP envoyé" });
  } catch (e: any) {
    return NextResponse.json({ message: e.message }, { status: 400 });
  }
}

export async function PUT(req: Request) {
  try {
    const { email, otp } = await req.json();

    const stored = getOTP(email);

    if (!stored) throw new Error("OTP introuvable");
    if (stored.expires < Date.now()) {
      deleteOTP(email);
      throw new Error("OTP expiré");
    }

    if (stored.otp !== otp) {
      throw new Error("OTP invalide");
    }

    console.log("User ", stored);

    deleteOTP(email);

    const model = new Coge();

    /** 🔥 BACKEND CHECK */
    const session = await model.authenticate(email);

    /** 🔥 CREATE SESSION */
    await createSession(session);

    return NextResponse.json({ data: session });
  } catch (e: any) {
    return NextResponse.json({ message: e.message }, { status: 401 });
  }
}

export async function PATCH(req: Request) {
  try {
    const { user, etablissement, coge, api_secret } = await req.json();
    const current = await getSession();
    if (!current) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const nextSession = {
      ...current,
      user: { ...(current as any).user, ...(user || {}) },
      etablissement: etablissement || (current as any).etablissement,
      coge: coge || (current as any).coge,
      api_secret: api_secret || (current as any).api_secret,
    };

    await createSession(nextSession);
    return NextResponse.json({ data: nextSession });
  } catch (e: any) {
    return NextResponse.json({ message: e.message || "Update failed" }, { status: 400 });
  }
}

export async function GET() {
  const session = await getSession();

  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.json({ data: session });
}

export async function DELETE() {
  await clearSession();
  return NextResponse.json({ message: "Déconnecté" });
}
