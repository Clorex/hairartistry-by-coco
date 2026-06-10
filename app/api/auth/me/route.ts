import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { verifyToken } from "@/lib/auth";

export async function GET() {
  try {
    const cookieStore = await cookies();

    const token =
      cookieStore.get("session");

    if (!token) {
      return NextResponse.json({
        authenticated: false,
      });
    }

    const user =
      verifyToken(token.value);

    return NextResponse.json({
      authenticated: true,
      user,
    });

  } catch {
    return NextResponse.json({
      authenticated: false,
    });
  }
}
