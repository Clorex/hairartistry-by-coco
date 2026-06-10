"use client";

import { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";

const CLOUD_NAME = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "dglcgqptz";

export default function VideoUploadForm({ onComplete }:{
  onComplete:()=>void
}) {

  const [title,setTitle] = useState("");
  const [description,setDescription] = useState("");
  const [file,setFile] = useState<any>(null);
  const [uploading,setUploading] = useState(false);

  async function saveVideo(){

    if(!file){
      alert("Select a video file.");
      return;
    }

    if(!title.trim()){
      alert("Enter a title.");
      return;
    }

    setUploading(true);

    const formData = new FormData();
    formData.append("file",file);
    formData.append("upload_preset","training");

    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/video/upload`,
      {
        method:"POST",
        body:formData
      }
    );

    const data = await res.json();

    if(!data.secure_url){
      alert("Upload failed. Check upload preset.");
      setUploading(false);
      return;
    }

    await addDoc(collection(db,"trainingVideos"),{
      title,
      description,
      videoUrl:data.secure_url,
      createdAt:new Date(),
    });

    setTitle("");
    setDescription("");
    setFile(null);
    setUploading(false);

    onComplete();
  }

  return (
    <div className="luxury-card p-8 mt-6">

      <h2 className="font-serif text-3xl mb-6">
        Add Training Video
      </h2>

      <input
        placeholder="Video Title"
        value={title}
        onChange={(e:any)=>setTitle(e.target.value)}
        className="w-full p-3 mb-4 bg-black border border-gold/30"
      />

      <textarea
        placeholder="Video Description"
        value={description}
        onChange={(e:any)=>setDescription(e.target.value)}
        className="w-full p-3 mb-4 bg-black border border-gold/30"
      />

      <input
        type="file"
        accept="video/*"
        onChange={(e:any)=>{
  const files = e.target.files;
  if(files && files.length > 0){
    setFile(files[0]);
  }
}}
        className="mb-4"
      />

      <button
        onClick={saveVideo}
        className="btn-gold"
      >
        Save Video
      </button>

      {uploading && <p>Uploading...</p>}

    </div>
  );
}




