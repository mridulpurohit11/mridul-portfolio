export const dynamic = "force-dynamic";
import { prisma } from "@/lib/prisma";
import Reveal from "@/components/Reveal";
import GlitchHeading from "@/components/GlitchHeading";
import HudPanel from "@/components/HudPanel";

export default async function AboutPage() {
  const education = await prisma.education.findMany({ orderBy: { order: "asc" } });
  const certificates = await prisma.certificate.findMany({ orderBy: { order: "asc" } });

  return (
    <main className="min-h-screen text-white px-6 py-24 max-w-4xl mx-auto">
      <Reveal>
        <div className="mb-4">
          <GlitchHeading text="About Me" className="text-4xl font-bold" />
        </div>
        <p className="text-neutral-400 mb-16">Education, experience, and certifications</p>
      </Reveal>

      <Reveal>
        <h2 className="text-2xl font-semibold mb-6">Education &amp; Internships</h2>
      </Reveal>
      <div className="space-y-4 mb-16">
        {education.length === 0 && <p className="text-neutral-500">Nothing added yet.</p>}
        {education.map((edu, i) => (
          <Reveal key={edu.id} delay={i * 0.1}>
            <HudPanel>
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-semibold">{edu.title}</h3>
                <span className="text-xs px-2 py-1 rounded-full bg-green-500/10 text-green-400 border border-green-500/20">
                  {edu.type}
                </span>
              </div>
              <p className="text-neutral-400 text-sm mb-1">{edu.institution}</p>
              {(edu.startDate || edu.endDate) && (
                <p className="text-neutral-500 text-xs mb-2">{edu.startDate} - {edu.endDate}</p>
              )}
              {edu.description && <p className="text-neutral-300 text-sm mt-2">{edu.description}</p>}
            </HudPanel>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <h2 className="text-2xl font-semibold mb-6">Certificates</h2>
      </Reveal>
      <div className="grid md:grid-cols-2 gap-4">
        {certificates.length === 0 && <p className="text-neutral-500">Nothing added yet.</p>}
        {certificates.map((cert, i) => (
          <Reveal key={cert.id} delay={i * 0.1}>
            <HudPanel>
              <h3 className="font-semibold mb-1">{cert.title}</h3>
              {cert.issuer && <p className="text-neutral-500 text-xs mb-3">{cert.issuer}</p>}
              {cert.fileType === "pdf" ? (
                <a href={cert.fileUrl} target="_blank" className="text-cyan-400 text-sm hover:underline">
                  View PDF Certificate
                </a>
              ) : (
                <img src={cert.fileUrl} alt={cert.title} className="rounded-lg border border-white/10 max-h-60 object-cover" />
              )}
            </HudPanel>
          </Reveal>
        ))}
      </div>
    </main>
  );
}