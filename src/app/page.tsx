import { prisma } from "@/lib/prisma";
export const dynamic = "force-dynamic";
import HeroSection from "@/components/HeroSection";
import InquiryForm from "@/components/InquiryForm";
import Reveal from "@/components/Reveal";
import HudPanel from "@/components/HudPanel";
import AboutSection from "@/components/AboutSection";
import TerminalSidePanel from "@/components/TerminalSidePanel";
import GlitchHeading from "@/components/GlitchHeading";
import SectionDivider from "@/components/SectionDivider";
import ContributionHeatmap from "@/components/ContributionHeatmap";
import GuestbookWidget from "@/components/GuestbookWidget";

export default async function Home() {
  const projects = await prisma.project.findMany({ orderBy: { order: "asc" } });
  const testimonials = await prisma.testimonial.findMany({ where: { approved: true } });
  const skills = await prisma.skill.findMany({ orderBy: { order: "asc" } });

  const colorMap: Record<string, string> = {
    cyan: "text-cyan-400",
    violet: "text-violet-400",
    green: "text-green-400",
    blue: "text-blue-400",
    amber: "text-amber-400",
  };

  return (
    <main className="min-h-screen text-white">
      <HeroSection projectCount={projects.length} />

      <AboutSection />

      <SectionDivider />

      <section className="px-6 py-10 max-w-5xl mx-auto bg-gradient-to-b from-transparent via-green-950/[0.06] to-transparent rounded-3xl">
        <Reveal>
          <div className="text-center mb-8">
            <GlitchHeading text="Skills & Stack" className="text-3xl font-bold" />
          </div>
        </Reveal>
        {skills.length === 0 && <p className="text-neutral-500 text-center">No skills added yet.</p>}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {skills.map((skill, i) => (
            <Reveal key={skill.id} delay={i * 0.1}>
              <HudPanel className="h-full min-h-[140px] flex flex-col justify-center">
                <p className={`${colorMap[skill.color] || "text-cyan-400"} text-sm mb-2`}>{skill.label}</p>
                <p className="font-semibold leading-snug">{skill.value}</p>
              </HudPanel>
            </Reveal>
          ))}
        </div>
      </section>

      <SectionDivider />

      <section id="projects" className="px-6 py-10 max-w-5xl mx-auto">
        <Reveal>
          <div className="text-center mb-2">
            <GlitchHeading text="Projects" className="text-3xl font-bold" />
          </div>
          <p className="text-neutral-500 text-center mb-8">Things I have built and am building</p>
        </Reveal>
        <div className="relative rounded-xl overflow-hidden border border-green-500/20 h-40 mb-8">
          <img
            src="https://images.stockcake.com/public/e/2/b/e2bf00a4-3b3b-44b0-b43e-ba34777bf730_medium/neon-coding-matrix-stockcake.jpg"
            alt="Holographic glowing code display"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.2)" }}></div>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <Reveal key={project.id} delay={i * 0.1}>
              <HudPanel className="group hover:-translate-y-1 hover:border-cyan-400/40 transition-all duration-300">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-semibold">{project.title}</h3>
                  <span className={project.status === "live" ? "text-xs px-3 py-1 rounded-full bg-green-500/10 text-green-400 border border-green-500/20" : "text-xs px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20"}>
                    {project.status === "live" ? "Live" : "In Progress"}
                  </span>
                </div>
                <p className="text-neutral-400 text-sm mb-5 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="text-xs bg-white/5 border border-white/10 px-2.5 py-1 rounded-md text-neutral-300">{tech}</span>
                  ))}
                </div>
                <div className="flex gap-4">
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" className="inline-flex items-center gap-1 text-cyan-400 text-sm hover:text-cyan-300 hover:gap-2 transition-all">View Live</a>
                  )}
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" className="inline-flex items-center gap-1 text-neutral-400 text-sm hover:text-neutral-300 hover:gap-2 transition-all">GitHub</a>
                  )}
                </div>
              </HudPanel>
            </Reveal>
          ))}
        </div>
      </section>

      <SectionDivider />

      {testimonials.length > 0 && (
        <section className="px-6 py-10 max-w-4xl mx-auto bg-gradient-to-b from-transparent via-cyan-950/[0.06] to-transparent rounded-3xl">
          <Reveal>
            <div className="text-center mb-8">
              <GlitchHeading text="What people say" className="text-3xl font-bold" />
            </div>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-6">
            {testimonials.map((t, i) => (
              <Reveal key={t.id} delay={i * 0.1}>
                <HudPanel>
                  <p className="text-neutral-300 mb-4 leading-relaxed">"{t.message}"</p>
                  <p className="font-medium">{t.name}</p>
                  {t.role && <p className="text-neutral-500 text-sm">{t.role}</p>}
                </HudPanel>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <SectionDivider />

      <section id="contact" className="px-6 py-10 max-w-6xl mx-auto text-center">
        <Reveal>
          <div className="mb-4">
            <GlitchHeading text="Get in touch" className="text-3xl font-bold" />
          </div>
          <p className="text-neutral-400 mb-8">Have a project in mind or just want to say hi? Reach out here.</p>
          <div className="flex flex-wrap gap-4 justify-center mb-8">
            <a href="mailto:mridulpurohit89@gmail.com" className="bg-white/5 border border-white/10 hover:border-cyan-400/40 px-6 py-3 rounded-lg transition">Email</a>
            <a href="https://github.com/mridulpurohit11" target="_blank" className="bg-white/5 border border-white/10 hover:border-cyan-400/40 px-6 py-3 rounded-lg transition">GitHub</a>
            <a href="https://www.linkedin.com/in/mridul-purohit-77488435a" target="_blank" className="bg-white/5 border border-white/10 hover:border-cyan-400/40 px-6 py-3 rounded-lg transition">LinkedIn</a>
          </div>
          <div className="mb-6 text-left">
            <ContributionHeatmap />
          </div>
          <div className="mb-6 text-left">
            <GuestbookWidget />
          </div>
          <div className="grid lg:grid-cols-5 gap-6 items-start text-left">
            <div className="lg:col-span-3">
              <InquiryForm />
            </div>
            <div className="lg:col-span-2">
              <TerminalSidePanel />
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}