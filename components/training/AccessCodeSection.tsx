"use client";

import { useState } from "react";
import { getDeviceFingerprint } from "@/lib/device";

export default function AccessCodeSection() {

  const [code,setCode] =
    useState("");

  const [message,setMessage] =
    useState("");

  const [loading,setLoading] =
    useState(false);

  async function activate() {

    try{

      setLoading(true);

      const authRes =
        await fetch("/api/auth/me");

      const authData =
        await authRes.json();

      if(!authData.authenticated){

        setMessage(
          "Please login before activating a code."
        );

        return;
      }

      let activationId =
        localStorage.getItem(
          "activation-device-id"
        );

      if(!activationId){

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

      const res =
        await fetch(
          "/api/training/activate-code",
          {
            method:"POST",
            headers:{
              "Content-Type":"application/json"
            },
            body:JSON.stringify({
              code,
              deviceId,
              userId:
                authData.user.uid
            })
          }
        );

      const data =
        await res.json();

      setMessage(
        data.message
      );

      if(data.success){

        window.location.reload();

      }

    }catch{

      setMessage(
        "Something went wrong."
      );

    }finally{

      setLoading(false);

    }

  }

  return (

    <section className="py-32">

      <div className="page-container max-w-xl mx-auto text-center">

        <h2 className="font-serif text-4xl mb-8">
          Activate Your Access
        </h2>

        <input
          value={code}
          onChange={(e:any)=>
            setCode(
              e.target.value
            )
          }
          placeholder="COCO-XXXXXX"
          className="
          w-full
          p-4
          bg-black
          border
          border-gold/30
          text-center
          "
        />

        <button
          onClick={activate}
          disabled={loading}
          className="
          btn-gold
          mt-6
          w-full
          "
        >
          {
            loading
            ? "Activating..."
            : "Activate Code"
          }
        </button>

        <p className="mt-6 text-sm text-white/60">
          {message}
        </p>

        <p className="mt-8 text-xs text-white/30">
          This access code is linked to this device.
          If you change phones or browsers,
          you will need a new code from Hair Artistry By Coco.
        </p>

      </div>

    </section>

  );
}


