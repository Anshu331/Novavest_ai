/**
 * Test MongoDB connection: npm run db:test
 * Requires .env.local with MONGODB_URI
 */
import mongoose from "mongoose";
import { readFileSync, existsSync } from "fs";
import { resolve } from "path";

function loadEnv() {
  const path = resolve(process.cwd(), ".env.local");
  if (!existsSync(path)) {
    console.error("Missing .env.local");
    process.exit(1);
  }
  for (const line of readFileSync(path, "utf8").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const i = trimmed.indexOf("=");
    if (i === -1) continue;
    const key = trimmed.slice(0, i);
    const val = trimmed.slice(i + 1);
    if (!process.env[key]) process.env[key] = val;
  }
}

loadEnv();
const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error("MONGODB_URI not set");
  process.exit(1);
}

console.log("Connecting to MongoDB Atlas...");
try {
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 15000 });
  console.log("✓ Connected");
  console.log("  Database:", mongoose.connection.db.databaseName);
  console.log("  Host:", mongoose.connection.host);
  await mongoose.disconnect();
  console.log("✓ Disconnected");
  process.exit(0);
} catch (e) {
  console.error("✗ Failed:", e.message);
  process.exit(1);
}
