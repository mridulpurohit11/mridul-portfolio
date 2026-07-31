export default function CoderIllustration() {
  return (
    <div className="relative rounded-2xl overflow-hidden border border-green-500/20">
      <video autoPlay muted loop playsInline className="w-full h-full object-cover">
        <source src="https://videos.pexels.com/video-files/7872720/7872720-uhd_2732_1440_25fps.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.2)" }}></div>
    </div>
  );
}