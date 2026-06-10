"use client";

import Sidebar from "@/components/admin/Sidebar";
import {
  collection,
  getDocs,
} from "firebase/firestore";
import { useEffect,useState } from "react";
import { db } from "@/lib/firebase";

export default function AdminChatPage(){

  const [chats,setChats] = useState<any[]>([]);

  useEffect(()=>{
    async function fetchChats(){
      const snap = await getDocs(collection(db,"chats"));
      setChats(
        snap.docs.map(doc=>({
          id:doc.id,
          ...doc.data()
        }))
      );
    }
    fetchChats();
  },[]);

  return(
    <div className="flex">

      <Sidebar/>

      <main className="flex-1 p-10">

        <h1 className="font-serif text-5xl mb-8">
          Chat Inbox
        </h1>

        <div className="luxury-card p-8">

          {chats.map(chat=>(
            <div key={chat.id} className="mb-4">
              <strong>{chat.userEmail}</strong>
            </div>
          ))}

        </div>

      </main>

    </div>
  );
}



