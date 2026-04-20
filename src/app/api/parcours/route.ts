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
  const matricule = req.nextUrl.searchParams.get("matricule")?.trim() || "";
  if (matricule) {
    const apiBaseUrl = process.env.API_BASE_URL || "http://localhost:5000/api/v1";
    const result = await request<ParcoursResponse>({
      url: `${apiBaseUrl}/parcours?matricule=${encodeURIComponent(matricule)}`,
    });

    if (!result.ok) {
      return NextResponse.json(
        { success: false, message: result.error.message, details: result.error.details },
        { status: result.status || 500 },
      );
    }

    return NextResponse.json(result.data, { status: 200 });
  }

  const slugEtab = req.nextUrl.searchParams.get("slugEtab")?.trim() || "";
  const slugAnnee = req.nextUrl.searchParams.get("slugAnnee")?.trim() || "";
  const slugProgramme = req.nextUrl.searchParams.get("slugProgramme")?.trim() || "";
  const search = req.nextUrl.searchParams.get("search")?.trim() || "";
  const page = parseInt(req.nextUrl.searchParams.get("page") || "1", 10);
  const limit = parseInt(req.nextUrl.searchParams.get("limit") || "10", 10);
  const offset = (page - 1) * limit;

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
  )}/${encodeURIComponent(slugAnnee)}?slug=${encodeURIComponent(
    slugProgramme,
  )}&student=${encodeURIComponent(search)}&offset=${offset}&limit=${limit}`;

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
