import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { getTokenFromRequest, verifyToken } from "@/lib/auth";
import { demoAssets } from "@/lib/demo-data";

const fallbackRecommendations = [
  {
    signal: "BUY",
    asset: "NVDA",
    confidence: 87,
    reasoning: "Strong AI sector momentum with solid earnings growth.",
  },
  {
    signal: "HOLD",
    asset: "AAPL",
    confidence: 72,
    reasoning: "Stable cash flows; limited near-term upside after recent rally.",
  },
  {
    signal: "SELL",
    asset: "TSLA",
    confidence: 68,
    reasoning: "Elevated volatility and weakening margin trends vs peers.",
  },
];

export async function POST(req: NextRequest) {
  const token = getTokenFromRequest(req);
  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!verifyToken(token)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let portfolio = demoAssets;
  try {
    const body = await req.json();
    if (body.portfolio) portfolio = body.portfolio;
  } catch {
    /* use demo */
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({
      recommendations: fallbackRecommendations,
      source: "fallback",
      reason: "GEMINI_API_KEY not set",
    });
  }

  const modelId =
    process.env.GEMINI_MODEL?.trim() || "gemini-2.5-flash";

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: modelId });

    const prompt = `You are a financial analyst AI. Given this portfolio: ${JSON.stringify(portfolio)}, 
provide exactly 3 specific investment recommendations. Return ONLY valid JSON array with fields: 
signal (BUY/SELL/HOLD), asset, confidence (0-100), reasoning (1 sentence). No markdown.`;

    const result = await model.generateContent(prompt);
    const raw = result.response.text().replace(/```json|```/g, "").trim();
    const jsonMatch = raw.match(/\[[\s\S]*\]/);
    const recommendations = JSON.parse(jsonMatch ? jsonMatch[0] : raw);

    if (!Array.isArray(recommendations) || recommendations.length === 0) {
      throw new Error("Invalid recommendations format");
    }

    return NextResponse.json({ recommendations, source: "gemini", model: modelId });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Gemini request failed";
    return NextResponse.json({
      recommendations: fallbackRecommendations,
      source: "fallback",
      reason: message,
    });
  }
}
