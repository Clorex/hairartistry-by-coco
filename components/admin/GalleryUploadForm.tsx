"use client";

import { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";

export default function GalleryUploadForm({
  onComplete,
}: {
  onComplete: () => void;
}) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [uploading, setUploading] = useState(false);

  async function handleUpload(e: any) {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    if (!title.trim()) {
      alert("Please enter a title before uploading.");
      return;
    }

    setUploading(true);

    try {
      for (let i = 0; i < files.length; i++) {
        const formData = new FormData();
        formData.append("file", files[i]);
        formData.append("upload_preset", "gallery");

        const res = await fetch(
          `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`,
          {
            method: "POST",
            body: formData,
          }
        );

        const data = await res.json();

        if (!data.secure_url) {
          throw new Error("Upload failed.");
        }

        await addDoc(collection(db, "gallery"), {
          image: data.secure_url,
          publicId: data.public_id,
          title,
          description,
          createdAt: new Date(),
        });
      }

      // Reset form
      setTitle("");
      setDescription("");
      e.target.value = null;

      onComplete();
    } catch (error) {
      console.error("Upload error:", error);
      alert("Upload failed. Please try again.");
    }

    setUploading(false);
  }

  return (
    <div className="luxury-card p-8 mt-6">
      <h2 className="font-serif text-3xl mb-6">
        Add New Styling
      </h2>

      <input
        placeholder="Styling Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full p-3 mb-4 bg-black border border-gold/30"
      />

      <textarea
        placeholder="Styling Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="w-full p-3 mb-6 bg-black border border-gold/30"
      />

      <input
        type="file"
        multiple
        accept="image/*"
        onChange={handleUpload}
        className="mb-4"
      />

      {uploading && (
        <p className="text-gold text-sm">
          Uploading
        </p>
      )}
    </div>
  );
}



