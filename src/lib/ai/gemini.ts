import { GoogleGenerativeAI } from "@google/generative-ai";

let genAI: GoogleGenerativeAI | null = null;

function getGenAI(): GoogleGenerativeAI {
  if (!genAI) {
    genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
  }
  return genAI;
}

export async function generateTripPlan(
  userQuery: string,
  destinationData: object
): Promise<string> {
  const ai = getGenAI();
  const model = ai.getGenerativeModel({ model: "gemini-2.0-flash" });

  const { systemPrompt } = await import("./prompts");
  const groundedPrompt = systemPrompt.replace(
    "{{DESTINATION_DATA}}",
    JSON.stringify(destinationData, null, 2)
  );

  const result = await model.generateContent([
    { text: groundedPrompt },
    { text: `User Request: ${userQuery}` },
  ]);

  return result.response.text();
}
