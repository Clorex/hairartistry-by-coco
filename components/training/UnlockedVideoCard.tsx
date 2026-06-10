export default function UnlockedVideoCard({
  title,
  videoUrl,
  watermark
}:{
  title:string;
  videoUrl:string;
  watermark:string;
}) {
  return(
    <div className="luxury-card p-6 relative">
      <video
        controls
        controlsList="nodownload"
        className="w-full"
      >
        <source src={videoUrl}/>
      </video>

      <div className="absolute top-2 right-2 text-[10px] text-white/20">
        {watermark}
      </div>

      <h3 className="mt-4">{title}</h3>
    </div>
  );
}




