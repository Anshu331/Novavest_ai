import fs from "fs";
import path from "path";
import { GoogleGenerativeAI } from "@google/generative-ai";

const envPath = path.join(process.cwd(), ".env.local");
const env = fs.readFileSync(envPath, "utf8");
const match = env.match(/^GEMINI_API_KEY=(.+)$/m);
const apiKey = match?.[1]?.trim();

if (!apiKey) {
  console.error("FAIL: GEMINI_API_KEY missing in .env.local");
  process.exit(1);
}

console.log("GEMINI_API_KEY present:", apiKey.slice(0, 8) + "...");

const modelName = process.argv[2] || "gemini-2.5-flash";
const portfolio = [
  { symbol: "AAPL", name: "Apple Inc.", value: 48200, allocation: 19.4 },
  { symbol: "NVDA", name: "NVIDIA", value: 38500, allocation: 15.5 },
];

const genAI = new GoogleGenerativeAI(apiKey);
const model = genAI.getGenerativeModel({ model: modelName });
const prompt = `You are a financial analyst AI. Given this portfolio: ${JSON.stringify(portfolio)}, 
provide exactly 3 specific investment recommendations. Return ONLY valid JSON array with fields: 
signal (BUY/SELL/HOLD), asset, confidence (0-100), reasoning (1 sentence). No markdown.`;

try {
  const result = await model.generateContent(prompt);
  const text = result.response.text().replace(/```json|```/g, "").trim();
  const recommendations = JSON.parse(text);
  console.log(`OK: model "${modelName}"`);
  console.log(JSON.stringify(recommendations, null, 2));
} catch (err) {
  console.error(`FAIL:`, err.message || err);
  process.exit(1);
}
