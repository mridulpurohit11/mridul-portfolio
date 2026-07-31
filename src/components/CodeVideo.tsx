export default function CodeVideo({ className }: { className?: string }) {
  return (
    <div className={`relative overflow-hidden ${className || ""}`}>
      <video
        autoPlay
        muted
        loop
        playsInline
        className="w-full h-full object-cover"
      >
        <source src="https://videos.pexels.com/video-files/852292/852292-hd_1728_1080_25fps.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.25)" }}></div>
    </div>
  );
}