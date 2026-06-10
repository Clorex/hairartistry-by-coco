"use client";

import { useEffect, useState } from "react";
import AccessCodeSection from "./AccessCodeSection";

export default function TrainingAccessGate() {

  const [show,setShow] =
    useState(false);

  useEffect(()=>{

    async function check(){

      const auth =
        await fetch("/api/auth/me");

      const authData =
        await auth.json();

      if(!authData.authenticated){
        setShow(true);
        return;
      }

      let activationId =
        localStorage.getItem(
          "activation-device-id"
        );

      const fingerprint =
        await import("@/lib/device")
          .then(m=>m.getDeviceFingerprint());

      const deviceId =
        `${activationId}_${fingerprint}`;

      const access =
        await fetch(
          "/api/training/check-access",
          {
            method:"POST",
            headers:{
              "Content-Type":"application/json"
            },
            body:JSON.stringify({
              userId:
                authData.user.uid,
              deviceId,
            }),
          }
        );

      const accessData =
        await access.json();

      setShow(
        !accessData.active
      );
    }

    check();

  },[]);

  if(!show){
    return null;
  }

  return <AccessCodeSection />;
}


