import { NextResponse } from "next/server";
import { collection, addDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";

export async function POST(req:Request){

  const body = await req.json();

  await addDoc(collection(db,"trainingVideos"),{
    title:body.title,
    videoUrl:body.videoUrl,
    thumbnail:body.thumbnail,
    published:true,
    createdAt:new Date(),
  });

  return NextResponse.json({ success:true });
}

