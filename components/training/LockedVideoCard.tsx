export default function LockedVideoCard({ title }:{ title:string }) {
  return (
    <div className="luxury-card p-6">
      <div className="aspect-video bg-zinc-900 blur-sm flex items-center justify-center">
        ??
      </div>
      <h3 className="mt-4">{title}</h3>
      <p className="text-sm text-white/50">
        Activate your code to unlock.
      </p>
    </div>
  );
}




