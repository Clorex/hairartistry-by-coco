"use client";

import { useEffect, useState } from "react";
import { collection, getDocs, query, orderBy, limit } from "firebase/firestore";
import { db } from "@/lib/firebase";
import Link from "next/link";

export default function GalleryTeaser() {

  const [stylings,setStylings] = useState<any[]>([]);

  useEffect(()=>{
    async function fetchData(){
      const q = query(
        collection(db,"gallery"),
        orderBy("createdAt","desc"),
        limit(6)
      );

      const snap = await getDocs(q);

      const data = snap.docs.map(doc=>({
        id: doc.id,
        ...doc.data()
      }));

      setStylings(data);
    }

    fetchData();
  },[]);

  return (
    <section className="py-36">
      <div className="page-container">

        <h2 className="font-serif text-5xl mb-10 text-center">
          Gallery of Transformations
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">

          {stylings.map((s:any)=>(
            <div key={s.id} className="group relative">

              <div className="aspect-[3/4] overflow-hidden rounded">

                <img
                  src={s.image}
                  className="w-full h-full object-cover"
                />

              </div>

              <div className="absolute bottom-0 left-0 right-0 bg-black/70 p-4 opacity-0 group-hover:opacity-100 transition">
                <h4 className="text-gold text-sm uppercase tracking-widest">
                  {s.title}
                </h4>
                <p className="text-white/70 text-xs">
                  {s.description}
                </p>
              </div>

            </div>
          ))}

        </div>

        <div className="text-center mt-12">
          <Link href="/gallery" className="btn-gold">
            View Full Gallery
          </Link>
        </div>

      </div>
    </section>
  );
}




