import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";

export async function POST(request: Request) {
  const { searchParams } = new URL(request.url);
  const secret = searchParams.get("secret");

  if (secret !== process.env.REVALIDATION_SECRET) {
    return NextResponse.json({ error: "Invalid secret" }, { status: 401 });
  }

  const { path } = await request.json();
  if (!path) return NextResponse.json({ error: "Path required" }, { status: 400 });

  revalidatePath(path);
  return NextResponse.json({ revalidated: true, path });
}
