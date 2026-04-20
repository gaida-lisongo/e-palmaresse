import { NextRequest, NextResponse } from "next/server";
import { request } from "@/utils/request";

type ProgrammesResponse = {
  success?: boolean;
  message?: string;
  total?: number;
  data?: unknown[];
};

export async function GET(req: NextRequest) {
  const filiereId = req.nextUrl.searchParams.get("filiereId")?.trim() || "";
  if (!filiereId) {
    return NextResponse.json(
      { success: false, message: "Paramètre filiereId requis" },
      { status: 400 },
    );
  }

  const apiBaseUrl = process.env.API_BASE_URL || "http://localhost:5000/api/v1";
  const result = await request<ProgrammesResponse>({
    url: `${apiBaseUrl}/programmes?filiereId=${encodeURIComponent(filiereId)}`,
  });

  if (!result.ok) {
    return NextResponse.json(
      { success: false, message: result.error.message, details: result.error.details },
      { status: result.status || 500 },
    );
  }

  return NextResponse.json(result.data, { status: 200 });
}
