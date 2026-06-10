"use client";

import { useEffect,useState } from "react";
import { collection,getDocs,query,orderBy } from "firebase/firestore";
import { db } from "@/lib/firebase";
import LockedVideoCard from "./LockedVideoCard";
import UnlockedVideoCard from "./UnlockedVideoCard";
import Link from "next/link";
import { getDeviceFingerprint } from "@/lib/device";

export default function TrainingCatalog(){

  const [videos,setVideos] = useState<any[]>([]);
  const [user,setUser] = useState<any>(null);
  const [hasAccess,setHasAccess] = useState(false);
  const [checking,setChecking] = useState(true);

  useEffect(()=>{
    async function init(){

      const res = await fetch("/api/auth/me");
      const data = await res.json();

      if(data.authenticated){
        setUser(data.user);

        let activationId =
  localStorage.getItem(
    "activation-device-id"
  );

if (!activationId) {

  activationId =
    crypto.randomUUID();

  localStorage.setItem(
    "activation-device-id",
    activationId
  );
}

const fingerprint =
  await getDeviceFingerprint();

const deviceId =
  `${activationId}_${fingerprint}`;

        const accessRes = await fetch(
          "/api/training/check-access",
          {
            method:"POST",
            headers:{
              "Content-Type":"application/json"
            },
            body:JSON.stringify({
              userId:data.user.uid,
              deviceId
            })
          }
        );

        const accessData = await accessRes.json();
        setHasAccess(accessData.active);
      }

      const snap = await getDocs(
        query(collection(db,"trainingVideos"),
        orderBy("createdAt","desc"))
      );

      setVideos(
        snap.docs.map(doc=>({
          id:doc.id,
          ...doc.data()
        }))
      );

      setChecking(false);
    }

    init();
  },[]);

  if(checking){
    return <div className="py-32 text-center">Loading...</div>;
  }

  return(

    <section className="py-32">
      <div className="page-container">

        {!user && (
          <div className="text-center mb-12">
            <p className="text-white/60 mb-4">
              Login or create an account to activate a training code.
            </p>
            <Link href="/login" className="btn-gold mr-4">
              Sign In
            </Link>
            <Link href="/register" className="btn-ghost">
              Sign Up
            </Link>
          </div>
        )}

        {user && !hasAccess && (
          <div className="text-center mb-12">
            <p className="text-white/60 mb-4">
              Activate your access code to unlock training.
            </p>
          </div>
        )}

        <div className="grid md:grid-cols-3 gap-8">

          {videos.map((video:any)=>(
            hasAccess
              ? <UnlockedVideoCard
                  key={video.id}
                  title={video.title}
                  videoUrl={video.videoUrl}
                  watermark={user?.email}
                />
              : <LockedVideoCard
                  key={video.id}
                  title={video.title}
                />
          ))}

        </div>

      </div>
    </section>

  );
}




