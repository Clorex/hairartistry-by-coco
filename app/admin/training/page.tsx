"use client";

import { useEffect, useState } from "react";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import Sidebar from "@/components/admin/Sidebar";
import VideoUploadForm from "@/components/admin/VideoUploadForm";

export default function TrainingAdminPage() {

  const [videos,setVideos] = useState<any[]>([]);
  const [showForm,setShowForm] = useState(false);

  async function fetchVideos(){
    const snap = await getDocs(collection(db,"trainingVideos"));
    const data = snap.docs.map(doc=>({
      id:doc.id,
      ...doc.data()
    }));
    setVideos(data);
  }

  useEffect(()=>{
    fetchVideos();
  },[]);

  async function removeVideo(id:string){
    await deleteDoc(doc(db,"trainingVideos",id));
    fetchVideos();
  }

  return (
    <div className="flex">
      <Sidebar />

      <main className="flex-1 p-10">

        <div className="flex justify-between items-center mb-10">
          <h1 className="font-serif text-5xl">
            Training Videos
          </h1>

          <button
            onClick={()=>setShowForm(true)}
            className="btn-gold"
          >
            Add New Video
          </button>
        </div>

        {showForm && (
          <VideoUploadForm
            onComplete={()=>{
              setShowForm(false);
              fetchVideos();
            }}
          />
        )}

        <div className="grid grid-cols-3 gap-6 mt-10">
          {videos.map((v:any)=>(
            <div key={v.id} className="luxury-card p-4">

              <video
                controls
                className="w-full rounded"
              >
                <source src={v.videoUrl}/>
              </video>

              <h4 className="mt-3 text-gold">
                {v.title}
              </h4>

              <p className="text-white/60 text-sm">
                {v.description}
              </p>

              <button
                onClick={()=>removeVideo(v.id)}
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




