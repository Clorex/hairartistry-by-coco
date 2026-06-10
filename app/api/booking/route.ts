import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { resend } from "@/lib/resend";
import { bookingReceivedEmail } from "@/lib/booking-emails";

export async function POST(req: NextRequest) {
  try {
    const { name, email, phone, service, date, time } = await req.json();

    if (!name || !email || !phone || !service || !date || !time) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const docRef = await addDoc(collection(db, "bookings"), {
      name,
      email,
      phone,
      service,
      date,
      time,
      status: "pending",
      createdAt: serverTimestamp(),
    });

    await resend.emails.send({
      from: "HairArtistry by Coco <noreply@yourdomain.com>",
      to: email,
      subject: "Booking Request Received ?",
      html: bookingReceivedEmail({ name, service, date, time }),
    });

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Booking failed" }, { status: 500 });
  }
}

