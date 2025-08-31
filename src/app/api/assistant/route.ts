import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function POST(req: Request) {
  try {
    const { text, mode } = await req.json();
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    let prompt = "";

    if (mode === "task") {
      prompt = `
      Extract task details from this input.
      Input: "${text}"
      Respond ONLY in raw JSON (no extra text, no markdown, no explanation):
      {
        "title": "string",
        "date": "YYYY-MM-DD" | null,
        "time": "HH:mm" | null
      }`;
    } else {
      prompt = `
      You are a friendly AI assistant.
      Reply ONLY with 1-2 short sentences in Hinglish (mix Hindi + English).
      Do not repeat the question, just reply naturally.
      User: "${text}"
      Assistant:`;
    }

    const result = await model.generateContent(prompt);
    let raw = result.response.text().trim();

    if (mode === "task") {
      try {
        // clean markdown/code fences if Gemini returns ```json
        const clean = raw.replace(/```json|```/g, "").trim();
        const parsed = JSON.parse(clean);

        return NextResponse.json({ task: parsed });
      } catch (err) {
        console.error("❌ Task parse error:", raw);
        return NextResponse.json({ task: null });
      }
    } else {
      if (!raw) {
        raw = "Samajh nahi aaya, thoda aur clear batau?";
      }
      return NextResponse.json({ reply: raw });
    }
  } catch (err: any) {
    console.error("❌ Assistant API error:", err.message);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}
