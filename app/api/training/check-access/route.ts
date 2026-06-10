import { NextResponse } from "next/server";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";

export async function POST(req:Request){

  const { userId, deviceId } = await req.json();

  const result = await getDocs(
    query(
      collection(db,"trainingAccess"),
      where("userId","==",userId),
      where("deviceId","==",deviceId),
      where("active","==",true)
    )
  );

  return NextResponse.json({
    active: !result.empty
  });
}

