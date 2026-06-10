import {
  collection,
  addDoc,
  serverTimestamp
} from "firebase/firestore";

import { db } from "@/lib/firebase";

export async function logActivity(
  action:string,
  user:string
){
  try{
    await addDoc(
      collection(db,"activityLogs"),
      {
        action,
        user,
        createdAt:serverTimestamp(),
      }
    );
  } catch(error){
    console.error("Activity log error:",error);
  }
}

