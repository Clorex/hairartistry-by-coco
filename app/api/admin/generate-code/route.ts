import { NextResponse } from "next/server";
import { collection, addDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";

function generateCode() {
  return "COCO-" + Math.random().toString(36).substring(2,8).toUpperCase();
}

export async function POST() {
  try {

    const code = generateCode();

    await addDoc(collection(db, "accessCodes"), {
      code,
      used: false,
      createdAt: new Date(),
    });

    return NextResponse.json({ success: true, code });

  } catch (error) {

    console.error("Generate code error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to generate code." },
      { status: 500 }
    );
  }
}

