import { NextResponse } from "next/server";
import { db } from "@/lib/firebase";
import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
} from "firebase/firestore";

import {
  hashPassword,
  createToken,
} from "@/lib/auth";

export async function POST(req: Request) {

  try {

    const {
      fullName,
      email,
      phone,
      password,
    } = await req.json();

    const existing =
      await getDocs(
        query(
          collection(db,"users"),
          where("email","==",email)
        )
      );

    if(!existing.empty){

      return NextResponse.json(
        {
          success:false,
          message:"Email already exists"
        },
        {
          status:400
        }
      );
    }

    const passwordHash =
      await hashPassword(password);

    const docRef =
      await addDoc(
        collection(db,"users"),
        {
          fullName,
          email,
          phone,
          passwordHash,
          role:"user",
          createdAt:new Date(),
        }
      );

    const token =
      createToken({
        uid:docRef.id,
        email,
        role:"user",
      });

    const response =
      NextResponse.json({
        success:true,
      });

    response.cookies.set(
      "session",
      token,
      {
        httpOnly:true,
        secure:false,
        sameSite:"lax",
        path:"/",
        maxAge:60*60*24*30,
      }
    );

    return response;

  } catch(error:any){

    console.error(
      "REGISTER ERROR:",
      error
    );

    return NextResponse.json(
      {
        success:false,
        error:String(error),
      },
      {
        status:500,
      }
    );
  }
}
