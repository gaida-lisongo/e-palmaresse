import { NextRequest, NextResponse } from "next/server";
import { request } from "@/utils/request";

type CogeListResponse = {
  data?: unknown;
  message?: string;
};

export async function GET(_req: NextRequest, context: { params: Promise<{ slug: string }> }) {
  const { slug } = await context.params;

  if (!slug) {
    return NextResponse.json({ message: "Slug requis" }, { status: 400 });
  }

  const apiBaseUrl = process.env.API_BASE_URL || "http://localhost:5000/api/v1";
  const result = await request<CogeListResponse>({
    url: `${apiBaseUrl}/coge/etab/${encodeURIComponent(slug)}`,
  });

  if (!result.ok) {
    return NextResponse.json(
      { message: result.error.message, details: result.error.details },
      { status: result.status || 500 },
    );
  }

  return NextResponse.json(result.data, { status: 200 });
}
