import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import { registerSchema } from "@/lib/validations";
import { signToken, TOKEN_COOKIE } from "@/lib/auth";
import { syncAdminRole } from "@/lib/admin-access";
import { seedUserPortfolio } from "@/lib/seed-portfolio";

export async function POST(req: NextRequest) {
  if (!process.env.JWT_SECRET) {
    return NextResponse.json(
      { error: "Server misconfigured: JWT_SECRET is missing" },
      { status: 500 }
    );
  }

  try {
    const body = await req.json();
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.flatten() },
        { status: 400 }
      );
    }

    await connectDB();
    const exists = await User.findOne({ email: parsed.data.email });
    if (exists) {
      return NextResponse.json(
        { error: "Email already registered" },
        { status: 409 }
      );
    }

    const hashed = await bcrypt.hash(parsed.data.password, 12);
    const existingCount = await User.countDocuments();
    const user = await User.create({
      name: parsed.data.name,
      email: parsed.data.email,
      password: hashed,
      role: existingCount === 0 ? "admin" : "investor",
    });

    await seedUserPortfolio(user._id);

    const synced = await syncAdminRole(user);

    const token = signToken({
      userId: synced._id.toString(),
      role: synced.role as "investor" | "analyst" | "admin",
    });

    const res = NextResponse.json(
      {
        user: {
          id: synced._id,
          name: synced.name,
          email: synced.email,
          role: synced.role,
        },
      },
      { status: 201 }
    );

    res.cookies.set(TOKEN_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return res;
  } catch (err) {
    console.error("[register]", err);
    return NextResponse.json(
      {
        error:
          process.env.NODE_ENV === "development" && err instanceof Error
            ? err.message
            : "Internal server error",
      },
      { status: 500 }
    );
  }
}
