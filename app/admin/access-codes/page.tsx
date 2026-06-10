"use client";
import Sidebar from "@/components/admin/Sidebar";

export default function AccessCodesPage() {

  async function generate() {
    try {
      const res = await fetch("/api/admin/generate-code", {
        method: "POST",
      });

      const data = await res.json();

      if (data.success && data.code) {
        alert("New Code: " + data.code);
      } else {
        alert(data.message || "Failed to generate code.");
      }

    } catch (error) {
      alert("Something went wrong.");
    }
  }

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-10">
        <h1 className="font-serif text-5xl mb-8">
          Access Codes
        </h1>

        <button
          onClick={generate}
          className="btn-gold"
        >
          Generate New Code
        </button>

      </main>
    </div>
  );
}




