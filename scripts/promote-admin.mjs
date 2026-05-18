/**
 * Promote a user to admin by email.
 * Usage: node scripts/promote-admin.mjs you@example.com
 */
import fs from "fs";
import path from "path";
import mongoose from "mongoose";

const email = process.argv[2]?.trim().toLowerCase();
if (!email) {
  console.error("Usage: node scripts/promote-admin.mjs <email>");
  process.exit(1);
}

const envPath = path.join(process.cwd(), ".env.local");
const env = fs.readFileSync(envPath, "utf8");
const uri = env.match(/^MONGODB_URI=(.+)$/m)?.[1]?.trim();
if (!uri) {
  console.error("MONGODB_URI missing in .env.local");
  process.exit(1);
}

const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  role: String,
});

const User = mongoose.models.User || mongoose.model("User", UserSchema);

await mongoose.connect(uri);
const user = await User.findOneAndUpdate(
  { email },
  { role: "admin" },
  { new: true }
);
await mongoose.disconnect();

if (!user) {
  console.error(`No user found with email: ${email}`);
  process.exit(1);
}

console.log(`Promoted to admin: ${user.email} (${user.name})`);
