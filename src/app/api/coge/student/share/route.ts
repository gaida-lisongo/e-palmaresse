import { NextResponse } from "next/server";
import { sendMail } from "@/utils/mails/Mail";

type Payload = {
  to: string;
  studentName: string;
  matricule: string;
  year: string;
  school: string;
  programme: string;
  filiere: string;
  niveau: string;
  ncv: number;
  mention: string;
  decision: string;
};

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Payload;
    if (!body?.to || !body?.matricule) {
      return NextResponse.json(
        { success: false, message: "Payload incomplet" },
        { status: 400 },
      );
    }

    await sendMail({
      to: body.to,
      subject: `Parcours académique partagé - ${body.matricule}`,
      html: `
        <h2>Historique académique partagé</h2>
        <p><b>Étudiant:</b> ${body.studentName}</p>
        <p><b>Matricule:</b> ${body.matricule}</p>
        <p><b>Année:</b> ${body.year}</p>
        <p><b>Établissement:</b> ${body.school}</p>
        <p><b>Filière:</b> ${body.filiere}</p>
        <p><b>Programme:</b> ${body.programme} (${body.niveau})</p>
        <p><b>NCV:</b> ${body.ncv}</p>
        <p><b>Mention:</b> ${body.mention}</p>
        <p><b>Décision:</b> ${body.decision}</p>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error?.message || "Erreur envoi mail" },
      { status: 500 },
    );
  }
}
