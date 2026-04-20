import { NextRequest, NextResponse } from "next/server";
import { request } from "@/utils/request";

type ParcoursResponse = {
  success?: boolean;
  message?: string;
  count?: number;
  total?: number;
  items?: unknown[];
  data?: unknown[];
};

export async function GET(req: NextRequest) {
  const slugEtab = req.nextUrl.searchParams.get("slugEtab")?.trim() || "";
  const slugAnnee = req.nextUrl.searchParams.get("slugAnnee")?.trim() || "";
  const slugProgramme = req.nextUrl.searchParams.get("slugProgramme")?.trim() || "";

  if (!slugEtab || !slugAnnee || !slugProgramme) {
    return NextResponse.json(
      {
        success: false,
        message: "Paramètres requis: slugEtab, slugAnnee, slugProgramme",
      },
      { status: 400 },
    );
  }

  const apiBaseUrl = process.env.API_BASE_URL || "http://localhost:5000/api/v1";
  const targetUrl = `${apiBaseUrl}/parcours/${encodeURIComponent(
    slugEtab,
  )}/${encodeURIComponent(slugAnnee)}?slug=${encodeURIComponent(slugProgramme)}`;

  const result = await request<ParcoursResponse>({
    url: targetUrl,
  });

  if (!result.ok) {
    return NextResponse.json(
      { success: false, message: result.error.message, details: result.error.details },
      { status: result.status || 500 },
    );
  }

  return NextResponse.json(result.data, { status: 200 });
}
