import { NextResponse } from "next/server";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";

export async function GET() {
  try {
    const snap = await getDocs(collection(db,"bookings"));

    const bookings = snap.docs.map(doc=>({
      id: doc.id,
      ...doc.data()
    }));

    return NextResponse.json({ bookings });

  } catch {
    return NextResponse.json(
      { error:"Failed to fetch bookings" },
      { status:500 }
    );
  }
}

