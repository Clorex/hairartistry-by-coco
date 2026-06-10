import { NextResponse } from "next/server";
import {
  collection,
  query,
  where,
  getDocs,
  addDoc,
  updateDoc,
  doc,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { logActivity } from "@/lib/activityLog";

export async function POST(req: Request) {

  const { code,deviceId,userId } = await req.json();

  const result = await getDocs(
    query(collection(db,"accessCodes"),where("code","==",code))
  );

  if(result.empty){
    return NextResponse.json({
      success:false,
      message:"Invalid code"
    });
  }

  const accessDoc = result.docs[0];
  const access = accessDoc.data();

  if(access.used && access.deviceId!==deviceId){
    return NextResponse.json({
      success:false,
      message:"Code already used"
    });
  }

  await updateDoc(
    doc(db,"accessCodes",accessDoc.id),
    {
      used:true,
      deviceId,
      activatedBy:userId,
    }
  );

  await addDoc(collection(db,"trainingAccess"),{
    userId,
    accessCode:code,
    deviceId,
    active:true,
  });

  await logActivity("Code Activated",userId);

  return NextResponse.json({
    success:true,
    message:"Training unlocked"
  });
}

