import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
function getClient() { return new OpenAI({ apiKey: process.env.OPENAI_API_KEY || "", baseURL: "https://api.deepseek.com/v1" }); }

export async function POST(req: NextRequest) {
  try {
    const { originalText, targetLanguage, context } = await req.json();
    const prompt = `Edit and refine this translation:\nOriginal Text: ${originalText || "Text to translate"}\nTarget Language: ${targetLanguage || "English"}\nContext: ${context || "General content"}\n\nProvide: Accurate translation, cultural adaptations, terminology notes, and alternative phrasings where nuance differs.`;
    const completion = await getClient().chat.completions.create({ model: "deepseek-chat", messages: [{ role: "user", content: prompt }], max_tokens: 1500, temperature: 0.5 });
    return NextResponse.json({ result: completion.choices[0]?.message?.content || "No output." });
  } catch (e) { return NextResponse.json({ error: "Failed" }, { status: 500 }); }
}
