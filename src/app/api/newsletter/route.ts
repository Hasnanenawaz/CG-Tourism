import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function POST(request: Request) {
  try {
    const { email, name } = await request.json();
    if (!email) return NextResponse.json({ error: "Email is required" }, { status: 400 });

    const supabase = createAdminClient();
    const { error } = await supabase.from("newsletter_subscribers").upsert({ email, name, is_active: true }, { onConflict: "email" });

    if (error) throw error;
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Newsletter error:", error);
    return NextResponse.json({ error: "Failed to subscribe. Please try again." }, { status: 500 });
  }
}
