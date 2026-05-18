import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB, isDbConfigured } from "@/lib/mongodb";

export async function GET() {
  if (!isDbConfigured()) {
    return NextResponse.json(
      { ok: false, error: "MONGODB_URI is not set in .env.local" },
      { status: 500 }
    );
  }

  try {
    await connectDB();
    const state = mongoose.connection.readyState;
    const states: Record<number, string> = {
      0: "disconnected",
      1: "connected",
      2: "connecting",
      3: "disconnecting",
    };

    return NextResponse.json({
      ok: state === 1,
      status: states[state] ?? "unknown",
      database: mongoose.connection.db?.databaseName ?? null,
      host: mongoose.connection.host ?? null,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Connection failed";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
