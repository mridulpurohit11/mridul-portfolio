import Reveal from "@/components/Reveal";
import { prisma } from "@/lib/prisma";

export default async function AboutSection() {
  const config = await prisma.siteConfig.findUnique({ where: { id: "main" } });

  const text1 = config?.aboutText1 || "I am a full-stack developer and student at Graphic Era Hill University, Dehradun.";
  const text2 = config?.aboutText2 || "Currently building Project LOOP.";

  return (
    <section id="about" className="px-6 py-10 max-w-4xl mx-auto">
      <Reveal>
        <div className="grid md:grid-cols-3 gap-8 items-center">
          <div className="md:col-span-1">
            <div className="relative rounded-xl overflow-hidden border border-green-500/20 aspect-square">
              <video autoPlay muted loop playsInline className="w-full h-full object-cover">
                <source src="https://videos.pexels.com/video-files/6330779/6330779-hd_1920_1080_30fps.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.2)" }}></div>
            </div>
          </div>
          <div className="md:col-span-2">
            <p className="text-green-400 text-sm tracking-widest uppercase mb-3 font-mono">$ about_me</p>
            <p className="text-neutral-300 leading-relaxed mb-4">{text1}</p>
            <p className="text-neutral-400 leading-relaxed">{text2}</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}