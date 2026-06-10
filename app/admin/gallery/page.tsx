"use client";

import { useEffect, useState } from "react";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import Sidebar from "@/components/admin/Sidebar";
import GalleryUploadForm from "@/components/admin/GalleryUploadForm";

export default function GalleryAdminPage() {

  const [stylings,setStylings] = useState<any[]>([]);
  const [showForm,setShowForm] = useState(false);

  async function fetchStylings(){
    const snap = await getDocs(collection(db,"gallery"));
    const data = snap.docs.map(doc=>({
      id: doc.id,
      ...doc.data()
    }));
    setStylings(data);
  }

  useEffect(()=>{
    fetchStylings();
  },[]);

  async function removeStyling(id:string){
    await deleteDoc(doc(db,"gallery",id));
    fetchStylings();
  }

  return (
    <div className="flex">
      <Sidebar />

      <main className="flex-1 p-10">

        <div className="flex justify-between items-center mb-10">
          <h1 className="font-serif text-5xl">
            Gallery Manager
          </h1>

          <button
            onClick={()=>setShowForm(true)}
            className="btn-gold"
          >
            Add New Styling
          </button>
        </div>

        {showForm && (
          <GalleryUploadForm
            onComplete={()=>{
              setShowForm(false);
              fetchStylings();
            }}
          />
        )}

        <div className="grid grid-cols-3 gap-6 mt-10">
          {stylings.map((s:any)=>(
            <div key={s.id} className="luxury-card p-4">

              <img src={s.image} className="rounded"/>

              <h4 className="mt-3 text-gold">
                {s.title}
              </h4>

              <p className="text-white/60 text-sm">
                {s.description}
              </p>

              <button
                onClick={()=>removeStyling(s.id)}
                className="text-red-500 text-sm mt-2"
              >
                Delete
              </button>

            </div>
          ))}
        </div>

      </main>
    </div>
  );
}




