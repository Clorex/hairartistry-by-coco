"use client";

import { useState } from "react";

export default function LoginPage(){

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  async function login(){

    const res = await fetch(
      "/api/auth/login",
      {
        method:"POST",
        headers:{
          "Content-Type":"application/json"
        },
        body:JSON.stringify({ email,password })
      }
    );

    if(res.ok){
      window.location.href="/training";
    } else {
      alert("Invalid credentials");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">

      <div className="luxury-card p-10 w-full max-w-md">

        <h1 className="font-serif text-4xl mb-6">
          Login
        </h1>

        <input
          className="w-full p-4 mb-4 bg-black border border-gold/30"
          placeholder="Email"
          value={email}
          onChange={(e:any)=>setEmail(e.target.value)}
        />

        <input
          type="password"
          className="w-full p-4 mb-6 bg-black border border-gold/30"
          placeholder="Password"
          value={password}
          onChange={(e:any)=>setPassword(e.target.value)}
        />

        <button
          onClick={login}
          className="btn-gold w-full"
        >
          Login
        </button>

      </div>

    </div>
  );
}




