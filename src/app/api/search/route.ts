import { NextResponse } from "next/server";
import { searchAll } from "@/lib/queries/search";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q");
  if (!q) return NextResponse.json({ results: [] });

  const results = await searchAll(q);
  return NextResponse.json({ results });
}
