import { NextResponse } from "next/server";
import { db } from "@/lib/firebase";
import {
  collection,
  query,
  where,
  getDocs,
} from "firebase/firestore";

import {
  comparePassword,
  createToken,
} from "@/lib/auth";

export async function POST(req: Request) {

  const { email, password } =
    await req.json();

  const result =
    await getDocs(
      query(
        collection(db, "users"),
        where("email", "==", email)
      )
    );

  if (result.empty) {
    return NextResponse.json(
      { success: false },
      { status: 401 }
    );
  }

  const userDoc =
    result.docs[0];

  const userData =
    userDoc.data();

  const valid =
    await comparePassword(
      password,
      userData.passwordHash
    );

  if (!valid) {
    return NextResponse.json(
      { success: false },
      { status: 401 }
    );
  }

  const token =
    createToken({
      uid: userDoc.id,
      email: userData.email,
      role: userData.role,
    });

  const response =
    NextResponse.json({
      success: true,
    });

  response.cookies.set(
    "session",
    token,
    {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
    }
  );

  return response;
}
