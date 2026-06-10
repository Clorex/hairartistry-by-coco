import {
  collection,
  addDoc,
  serverTimestamp
} from "firebase/firestore";

import { db } from "@/lib/firebase";

export async function createNotification(
  title:string,
  message:string
){
  await addDoc(collection(db,"notifications"),{
    title,
    message,
    read:false,
    createdAt:serverTimestamp(),
  });
}
