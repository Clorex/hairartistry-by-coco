"use client";

import {
  collection,
  addDoc,
  query,
  orderBy,
  onSnapshot,
  doc,
  setDoc,
  serverTimestamp,
} from "firebase/firestore";

import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";

export default function ChatPage() {

  const [user,setUser] = useState<any>(null);
  const [message,setMessage] = useState("");
  const [messages,setMessages] = useState<any[]>([]);

  useEffect(()=>{
    fetch("/api/auth/me")
      .then(res=>res.json())
      .then(data=>{
        if(data.authenticated){
          setUser(data.user);
        }
      });
  },[]);

  useEffect(()=>{
    if(!user) return;

    const q = query(
      collection(db,"chats",user.uid,"messages"),
      orderBy("createdAt","asc")
    );

    const unsub = onSnapshot(q,(snapshot)=>{
      setMessages(
        snapshot.docs.map(d=>({
          id:d.id,
          ...d.data()
        }))
      );
    });

    return ()=>unsub();

  },[user]);

  async function sendMessage(){

    if(!message.trim() || !user) return;

    await setDoc(
      doc(db,"chats",user.uid),
      {
        userId:user.uid,
        userEmail:user.email,
        unreadAdmin:true,
        updatedAt:serverTimestamp(),
      },
      { merge:true }
    );

    await addDoc(
      collection(db,"chats",user.uid,"messages"),
      {
        sender:"user",
        text:message,
        createdAt:serverTimestamp(),
      }
    );

    setMessage("");
  }

  if(!user){
    return <div className="p-10">Please login</div>;
  }

  return (
    <div className="min-h-screen bg-black p-10">

      <h1 className="font-serif text-5xl mb-8">
        Chat Support
      </h1>

      <div className="luxury-card p-6 h-[500px] overflow-y-auto">

        {messages.map(msg=>(
          <div key={msg.id} className="mb-4">
            <strong>{msg.sender}</strong>
            <p>{msg.text}</p>
          </div>
        ))}

      </div>

      <div className="mt-6 flex gap-4">

        <input
          value={message}
          onChange={(e:any)=>setMessage(e.target.value)}
          className="flex-1 p-4 bg-black border border-gold/30"
        />

        <button
          onClick={sendMessage}
          className="btn-gold"
        >
          Send
        </button>

      </div>

    </div>
  );
}



