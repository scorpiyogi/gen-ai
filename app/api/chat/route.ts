import { GoogleGenerativeAI, GenerateContentResult } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";

// Define the expected structure of the incoming request
interface ChatRequest {
  prompt: string;
}

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GENERATIVE_AI_API_KEY as string);

export async function POST(req: NextRequest) {
  try {
    const { prompt }: ChatRequest = await req.json();

    if (!prompt) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    }
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    
    const result: GenerateContentResult = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    return NextResponse.json({ text });
  } catch (error) {
    console.error("AI API Error:", error);
    return NextResponse.json({ error: "Failed to process AI request" }, { status: 500 });
  }
}