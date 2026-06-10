"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/admin/Sidebar";

export default function Dashboard() {

  const [stats,setStats] = useState({
    users:0,
    bookings:0,
    codes:0,
    videos:0,
  });

  useEffect(()=>{
    fetch("/api/admin/stats")
      .then(res=>res.json())
      .then(data=>setStats(data));
  },[]);

  return (
    <div className="flex">
      <Sidebar />

      <main className="flex-1 p-10">

        <h1 className="font-serif text-6xl mb-10">
          Dashboard
        </h1>

        <div className="grid md:grid-cols-4 gap-6">

          <div className="luxury-card p-8">
            Users: {stats.users}
          </div>

          <div className="luxury-card p-8">
            Bookings: {stats.bookings}
          </div>

          <div className="luxury-card p-8">
            Access Codes: {stats.codes}
          </div>

          <div className="luxury-card p-8">
            Videos: {stats.videos}
          </div>

        </div>

      </main>
    </div>
  );
}




