import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-[280px] bg-zinc-950 border-r border-gold/20 min-h-screen p-6">
      <h2 className="font-serif text-3xl mb-10">
        Hair Artistry
        <br />
        By Coco
      </h2>

      <nav className="space-y-6 text-white/70">
        <Link href="/admin/dashboard">Dashboard</Link><br/>
        <Link href="/admin/bookings">Bookings</Link><br/>
        <Link href="/admin/users">Users</Link><br/>
        <Link href="/admin/access-codes">Access Codes</Link><br/>
        <Link href="/admin/training">Training Videos</Link><br/>
        <Link href="/admin/gallery">Gallery</Link>
      </nav>
    </aside>
  );
}




