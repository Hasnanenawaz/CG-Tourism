import { NextResponse } from "next/server";
import { generateTripPlan } from "@/lib/ai/gemini";
import { getGroundingData } from "@/lib/ai/grounding";

export async function POST(request: Request) {
  try {
    const { query } = await request.json();
    if (!query) return NextResponse.json({ error: "Query is required" }, { status: 400 });

    const groundingData = await getGroundingData(query);
    const plan = await generateTripPlan(query, groundingData);
    return NextResponse.json({ plan });
  } catch (error) {
    console.error("AI Planner error:", error);
    return NextResponse.json({ error: "Failed to generate trip plan. Please try again." }, { status: 500 });
  }
}
