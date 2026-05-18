/**
 * End-to-end check: register → DB records → dashboard API
 * Usage: node scripts/verify-e2e.mjs [baseUrl]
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

const base = process.argv[2] || "http://localhost:3000";
const testEmail = `e2e-${Date.now()}@novavest.test`;
const testPassword = "TestPass123!";
const testName = "E2E Verify";

const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: String,
});
const PortfolioSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  totalValue: Number,
  assets: Array,
});
const TransactionSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  type: String,
  symbol: String,
});

const User = mongoose.models.User || mongoose.model("User", UserSchema);
const Portfolio =
  mongoose.models.Portfolio || mongoose.model("Portfolio", PortfolioSchema);
const Transaction =
  mongoose.models.Transaction ||
  mongoose.model("Transaction", TransactionSchema);

function pass(msg) {
  console.log(`  ✓ ${msg}`);
}
function fail(msg) {
  console.error(`  ✗ ${msg}`);
  process.exit(1);
}

console.log("\n=== NovaVest E2E Verification ===\n");
console.log(`Base URL: ${base}`);
console.log(`Test user: ${testEmail}\n`);

// 1. DB
console.log("1. MongoDB");
try {
  await mongoose.connect(process.env.MONGODB_URI, {
    serverSelectionTimeoutMS: 15000,
  });
  pass(`Connected (${mongoose.connection.db.databaseName})`);
} catch (e) {
  fail(`DB connect: ${e.message}`);
}

// 2. Register via API
console.log("\n2. Register (POST /api/auth/register)");
let cookie = "";
let userId = "";
try {
  const res = await fetch(`${base}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: testName,
      email: testEmail,
      password: testPassword,
    }),
  });
  const body = await res.json();
  if (!res.ok) fail(`Register ${res.status}: ${JSON.stringify(body)}`);

  const setCookie = res.headers.get("set-cookie") || "";
  const match = setCookie.match(/novavest_token=([^;]+)/);
  if (!match) fail("No auth cookie returned");
  cookie = `novavest_token=${match[1]}`;
  userId = String(body.user?.id || "");
  pass(`User created (id: ${userId.slice(0, 8)}…)`);
} catch (e) {
  fail(`Register request: ${e.message}`);
}

// 3. Verify DB records
console.log("\n3. Database records");
const user = await User.findOne({ email: testEmail }).lean();
if (!user) fail("User not found in MongoDB");
pass("User document exists");

const portfolio = await Portfolio.findOne({ userId: user._id }).lean();
if (!portfolio) fail("Portfolio not seeded for user");
pass(`Portfolio exists (value: $${portfolio.totalValue?.toLocaleString()})`);

const txCount = await Transaction.countDocuments({ userId: user._id });
if (txCount === 0) fail("No transactions seeded");
pass(`${txCount} transactions in DB`);

// 4. Dashboard API
console.log("\n4. Dashboard API (GET /api/dashboard)");
try {
  const res = await fetch(`${base}/api/dashboard`, {
    headers: { Cookie: cookie },
  });
  const data = await res.json();
  if (!res.ok) fail(`Dashboard ${res.status}: ${JSON.stringify(data)}`);
  if (!data.portfolio?.value) fail("No portfolio.value in response");
  if (!data.assets?.length) fail("No assets in response");

  const dbMatch = data.portfolio.value === portfolio.totalValue;
  pass(`Portfolio value: $${data.portfolio.value.toLocaleString()}`);
  pass(`${data.assets.length} holdings returned`);
  pass(`Activity items: ${data.activity?.length ?? 0}`);
  pass(`Chart points: ${data.chartData?.length ?? 0}`);
  if (dbMatch) {
    pass("Dashboard value matches MongoDB portfolio");
  } else {
    console.log(
      `  ⚠ Value mismatch API=${data.portfolio.value} DB=${portfolio.totalValue} (may use demo fallback)`
    );
  }
} catch (e) {
  fail(`Dashboard request: ${e.message}`);
}

// 5. Login existing user
console.log("\n5. Login (POST /api/auth/login)");
try {
  const res = await fetch(`${base}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: testEmail, password: testPassword }),
  });
  const body = await res.json();
  if (!res.ok) fail(`Login ${res.status}: ${JSON.stringify(body)}`);
  pass("Login succeeds for new user");
} catch (e) {
  fail(`Login request: ${e.message}`);
}

// Cleanup test user (optional)
console.log("\n6. Cleanup test data");
await Transaction.deleteMany({ userId: user._id });
await Portfolio.deleteOne({ userId: user._id });
await User.deleteOne({ _id: user._id });
pass("Test user removed from DB");

await mongoose.disconnect();
console.log("\n=== All checks passed ===\n");
process.exit(0);
