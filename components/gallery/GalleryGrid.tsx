"use client";

import { useEffect, useState } from "react";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { db } from "@/lib/firebase";

export default function GalleryGrid() {

  const [images,setImages] = useState<any[]>([]);

  useEffect(()=>{
    async function fetchData(){
      const q = query(
        collection(db,"gallery"),
        orderBy("createdAt","desc")
      );

      const snap = await getDocs(q);

      const data = snap.docs.map(doc=>({
        id: doc.id,
        ...doc.data()
      }));

      setImages(data);
    }
    fetchData();
  },[]);

  return (
    <section className="py-32">
      <div className="page-container grid grid-cols-2 md:grid-cols-3 gap-8">

        {images.map((img:any)=>(
          <div key={img.id} className="group relative">

            <div className="aspect-[3/4] overflow-hidden rounded">

              <img
                src={img.image}
                className="w-full h-full object-cover"
              />

            </div>

            <div className="absolute bottom-0 left-0 right-0 bg-black/70 p-4 opacity-0 group-hover:opacity-100 transition">
              <h4 className="text-gold text-sm uppercase tracking-widest">
                {img.title}
              </h4>
              <p className="text-white/70 text-xs">
                {img.description}
              </p>
            </div>

          </div>
        ))}

      </div>
    </section>
  );
}




