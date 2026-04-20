import { NextResponse } from "next/server";
import { CogeMail } from "@/utils/mails/CogeMail";

type Payload = {
  to: string;
  etablissement: string;
  activeYear: string;
  total: number;
  success: number;
  failed: number;
  rowsCsv: string;
};

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Payload;

    if (!body?.to || !body?.rowsCsv) {
      return NextResponse.json(
        { success: false, message: "Payload incomplet pour le rapport AB" },
        { status: 400 },
      );
    }

    const mail = new CogeMail();
    await mail.sendAbBulkReport({
      to: body.to,
      etablissement: body.etablissement || "Etablissement",
      activeYear: body.activeYear || "N/A",
      total: Number(body.total || 0),
      success: Number(body.success || 0),
      failed: Number(body.failed || 0),
      rowsCsv: body.rowsCsv,
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error?.message || "Mail error" },
      { status: 500 },
    );
  }
}
