import { NextResponse } from "next/server";
import { comparePassword, createToken } from "@/lib/auth";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { logActivity } from "@/lib/activityLog";

export async function POST(req: Request) {

  const { email,password } = await req.json();

  const adminDoc = await getDoc(doc(db,"adminSettings","main"));

  if(!adminDoc.exists()){
    return NextResponse.json({ success:false },{ status:500 });
  }

  const admin = adminDoc.data();

  if(admin.email!==email){
    return NextResponse.json({ success:false },{ status:401 });
  }

  const valid = await comparePassword(password,admin.passwordHash);

  if(!valid){
    return NextResponse.json({ success:false },{ status:401 });
  }

  const token = createToken({ role:"admin" });

  await logActivity("Admin Login",email);

  const response = NextResponse.json({ success:true });

  response.cookies.set("admin-session",token,{
    httpOnly:true,
    path:"/",
    maxAge:60*60*24*30,
  });

  return response;
}

