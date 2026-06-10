"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/admin/Sidebar";

export default function BookingsPage() {

  const [bookings,setBookings] = useState<any[]>([]);

  useEffect(()=>{
    fetch("/api/admin/bookings")
      .then(res=>res.json())
      .then(data=>setBookings(data.bookings || []));
  },[]);

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-10">

        <h1 className="font-serif text-5xl mb-8">
          Bookings
        </h1>

        <div className="luxury-card p-8 overflow-x-auto">

          <table className="w-full text-left">

            <thead>
              <tr>
                <th>Name</th>
                <th>Service</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {bookings.map((b:any)=>(
                <tr key={b.id}>
                  <td>{b.name}</td>
                  <td>{b.service}</td>
                  <td>{b.date}</td>
                  <td>{b.status}</td>
                </tr>
              ))}
            </tbody>

          </table>

        </div>

      </main>
    </div>
  );
}




