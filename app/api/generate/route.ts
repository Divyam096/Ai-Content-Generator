import { NextResponse } from "next/server";
import { generateAIContent } from "@/utils/AiModel";

export async function POST(request: Request) {
  try {
    const { prompt } = await request.json();

    if (!prompt || typeof prompt !== "string") {
      return NextResponse.json(
        { error: "Prompt is required." },
        { status: 400 }
      );
    }

    const result = await generateAIContent(prompt);

    return NextResponse.json({ result });
  } catch (error) {
    console.error("AI generation error:", error);
    const message =
      error instanceof Error
        ? error.message
        : "Unable to generate content right now.";
    return NextResponse.json(
      { error: message },
      { status: message.includes("Prompt") ? 400 : 500 }
    );
  }
}

