import { NextRequest, NextResponse } from "next/server";
import { request } from "@/utils/request";

export async function GET(req: NextRequest) {
  const filiereId = req.nextUrl.searchParams.get("filiereId");
  if (!filiereId) {
    return NextResponse.json({ message: "filiereId requis" }, { status: 400 });
  }

  const apiBaseUrl = process.env.API_BASE_URL || "http://localhost:5000/api/v1";
  const result = await request<any>({
    url: `${apiBaseUrl}/filieres/etablissements?filiereId=${encodeURIComponent(filiereId)}`,
  });

  if (!result.ok) {
    return NextResponse.json(
      { message: result.error.message, details: result.error.details },
      { status: result.status || 500 },
    );
  }

  return NextResponse.json(result.data, { status: 200 });
}
