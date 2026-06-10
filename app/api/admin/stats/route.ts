import { NextResponse } from "next/server";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";

export async function GET() {
  try {

    const usersSnap = await getDocs(collection(db, "users"));
    const bookingsSnap = await getDocs(collection(db, "bookings"));
    const codesSnap = await getDocs(collection(db, "accessCodes"));
    const videosSnap = await getDocs(collection(db, "trainingVideos"));

    return NextResponse.json({
      users: usersSnap.size,
      bookings: bookingsSnap.size,
      codes: codesSnap.size,
      videos: videosSnap.size,
    });

  } catch (error) {
    return NextResponse.json(
      { error: "Failed to load stats." },
      { status: 500 }
    );
  }
}

