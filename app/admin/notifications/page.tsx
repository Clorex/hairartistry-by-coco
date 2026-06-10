import Sidebar from "@/components/admin/Sidebar";

export default function NotificationsPage() {
  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 p-10">
        <h1 className="font-serif text-5xl mb-8">
          Notifications
        </h1>

        <div className="luxury-card p-8">
          Notifications will appear here.
        </div>
      </main>
    </div>
  );
}




