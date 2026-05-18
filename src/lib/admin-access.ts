import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import type { NextRequest } from "next/server";
import { getTokenFromRequest, verifyToken } from "@/lib/auth";

export function getAdminEmails(): string[] {
  const raw = process.env.ADMIN_EMAIL || process.env.ADMIN_EMAILS || "";
  return raw
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
}

/** Promote user to admin when eligible (first/only user or listed in ADMIN_EMAIL). */
export async function syncAdminRole<
  T extends { _id: unknown; email: string; role: string },
>(user: T): Promise<T & { role: string }> {
  if (user.role === "admin") return user;

  await connectDB();
  const email = user.email.toLowerCase();
  const listed = getAdminEmails().includes(email);
  const total = await User.countDocuments();
  const first = await User.findOne().sort({ createdAt: 1 }).select("_id");
  const isFirst =
    first?._id?.toString() ===
    (typeof user._id === "object" && user._id !== null && "toString" in user._id
      ? (user._id as { toString(): string }).toString()
      : String(user._id));

  if (listed || isFirst || total === 1) {
    await User.findByIdAndUpdate(user._id, { role: "admin" });
    return { ...user, role: "admin" };
  }

  return user;
}

export async function requireAdminUser(req: NextRequest) {
  const token = getTokenFromRequest(req);
  if (!token) return null;

  const payload = verifyToken(token);
  if (!payload) return null;

  await connectDB();
  let user = await User.findById(payload.userId).select("-password");
  if (!user) return null;

  user = await syncAdminRole(user);
  if (user.role !== "admin") return null;

  return user;
}
