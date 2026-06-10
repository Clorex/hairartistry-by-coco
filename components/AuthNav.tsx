"use client";

import { useEffect, useState } from "react";

export default function AuthNav() {

  const [loggedIn,setLoggedIn] =
    useState(false);

  useEffect(()=>{

    async function check(){

      const res =
        await fetch("/api/auth/me");

      const data =
        await res.json();

      setLoggedIn(
        data.authenticated
      );
    }

    check();

  },[]);

  async function logout(){

    await fetch(
      "/api/auth/logout",
      {
        method:"POST",
      }
    );

    window.location.href="/";
  }

  if(!loggedIn){
    return (
      <a
        href="/login"
        className="text-sm tracking-[.2em]"
      >
        LOGIN
      </a>
    );
  }

  return (
    <button
      onClick={logout}
      className="text-sm tracking-[.2em]"
    >
      LOGOUT
    </button>
  );
}




