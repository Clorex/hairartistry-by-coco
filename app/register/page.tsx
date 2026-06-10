"use client";

import { useState } from "react";

export default function RegisterPage(){

  const [fullName,setFullName]=useState("");
  const [phone,setPhone]=useState("");
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");

  async function register(){

    const res = await fetch("/api/auth/register",{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify({
        fullName,
        phone,
        email,
        password
      })
    });

    const data = await res.json();

if(res.ok){
  window.location.href="/training";
}else{
  alert(
    data.message ||
    "Registration failed"
  );
}
  }

  return(
    <div className="min-h-screen flex items-center justify-center bg-black">

      <div className="luxury-card p-10 w-full max-w-md">

        <h1 className="font-serif text-4xl mb-6">
          Create Account
        </h1>

        <input className="w-full p-4 mb-4 bg-black border border-gold/30"
          placeholder="Full Name"
          value={fullName}
          onChange={(e:any)=>setFullName(e.target.value)}
        />

        <input className="w-full p-4 mb-4 bg-black border border-gold/30"
          placeholder="Phone"
          value={phone}
          onChange={(e:any)=>setPhone(e.target.value)}
        />

        <input className="w-full p-4 mb-4 bg-black border border-gold/30"
          placeholder="Email"
          value={email}
          onChange={(e:any)=>setEmail(e.target.value)}
        />

        <input type="password"
          className="w-full p-4 mb-6 bg-black border border-gold/30"
          placeholder="Password"
          value={password}
          onChange={(e:any)=>setPassword(e.target.value)}
        />

        <button onClick={register} className="btn-gold w-full">
          Register
        </button>

      </div>

    </div>
  );
}




