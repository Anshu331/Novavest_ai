import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { getTokenFromRequest, verifyToken } from "@/lib/auth";
import Transaction from "@/models/Transaction";
import { demoTransactions } from "@/lib/demo-data";

export async function GET(req: NextRequest) {
  const token = getTokenFromRequest(req);
  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const payload = verifyToken(token);
  if (!payload) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await connectDB();
    const transactions = await Transaction.find({ userId: payload.userId })
      .sort({ date: -1 })
      .lean();
    if (transactions.length) {
      return NextResponse.json({ transactions });
    }
  } catch {
    /* demo fallback */
  }

  return NextResponse.json({ transactions: demoTransactions });
}
