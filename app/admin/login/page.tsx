"use client";
import { useState } from "react";

export default function AdminLogin() {
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  async function login() {
    const res = await fetch("/api/admin/login", {
      method:"POST",
      headers:{ "Content-Type":"application/json" },
      body:JSON.stringify({ email,password }),
    });

    if(res.ok){
      window.location.href="/admin/dashboard";
    }
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="luxury-card p-10 w-full max-w-md">
        <h1 className="font-serif text-5xl mb-8">
          Admin Login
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

        <button onClick={login} className="btn-gold w-full">
          Login
        </button>
      </div>
    </div>
  );
}




