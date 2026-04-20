import { NextResponse } from "next/server";
import { Mail } from "@/utils/mails/Mail";

export async function POST(req: Request) {
  try {
    const { name, email, topic, message } = await req.json();

    const recipient =
      process.env.NEXT_PUBLIC_ESURSI ||
      process.env.MAIL_FROM ||
      process.env.MAIL_USER;

    if (!recipient) {
      return NextResponse.json({ message: "Destinataire non configuré" }, { status: 400 });
    }

    const mail = Mail.getInstance();
    await mail.send({
      to: recipient,
      subject: `[Contact ESURSI] ${topic || "Message"}`,
      html: `
        <div style="font-family:Arial,sans-serif;background:#f5f7fb;padding:24px;color:#1f2937;">
          <div style="max-width:640px;margin:0 auto;background:#ffffff;border-radius:16px;border:1px solid #e5e7eb;padding:24px;">
            <h2 style="margin:0 0 12px;">Nouveau message visiteur</h2>
            <p style="margin:0 0 8px;"><strong>Nom :</strong> ${name || "-"}</p>
            <p style="margin:0 0 8px;"><strong>Email :</strong> ${email || "-"}</p>
            <p style="margin:0 0 8px;"><strong>Sujet :</strong> ${topic || "-"}</p>
            <p style="margin:12px 0 0;white-space:pre-line;">${message || ""}</p>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (e: any) {
    return NextResponse.json({ message: e.message || "Envoi impossible" }, { status: 500 });
  }
}
