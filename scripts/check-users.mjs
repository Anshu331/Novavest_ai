import mongoose from "mongoose";
import { readFileSync, existsSync } from "fs";
import { resolve } from "path";

const envPath = resolve(process.cwd(), ".env.local");
for (const line of readFileSync(envPath, "utf8").split("\n")) {
  const t = line.trim();
  if (!t || t.startsWith("#")) continue;
  const i = t.indexOf("=");
  if (i > -1 && !process.env[t.slice(0, i)]) process.env[t.slice(0, i)] = t.slice(i + 1);
}

await mongoose.connect(process.env.MONGODB_URI);
const db = mongoose.connection.db;
const users = await db.collection("users").find({}, { projection: { email: 1, name: 1, role: 1 } }).toArray();
const portfolios = await db.collection("portfolios").countDocuments();
const transactions = await db.collection("transactions").countDocuments();

console.log("\nUsers in database:", users.length);
for (const u of users) {
  const p = await db.collection("portfolios").findOne({ userId: u._id });
  const tx = await db.collection("transactions").countDocuments({ userId: u._id });
  console.log(`  - ${u.email} (${u.role}) | portfolio: ${p ? "yes" : "NO"} | txs: ${tx}`);
}
console.log(`\nTotal portfolios: ${portfolios}, transactions: ${transactions}\n`);
await mongoose.disconnect();
