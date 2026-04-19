import { NextResponse } from "next/server";
import { CogeMail } from "@/utils/mails/CogeMail";

export async function POST(req: Request) {
  try {
    const { etablissement, user } = await req.json();

    const mail = new CogeMail();

    await mail.sendValidationRequest({ etablissement, user });

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Mail error" }, { status: 500 });
  }
}
