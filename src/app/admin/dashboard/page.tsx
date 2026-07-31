export const dynamic = "force-dynamic";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import AddProjectForm from "@/components/AddProjectForm";
import AddResearchForm from "@/components/AddResearchForm";
import AddTestimonialForm from "@/components/AddTestimonialForm";
import AddSkillForm from "@/components/AddSkillForm";
import AddEducationForm from "@/components/AddEducationForm";
import AddCertificateForm from "@/components/AddCertificateForm";
import EditAboutForm from "@/components/EditAboutForm";
import ProjectRow from "@/components/ProjectRow";
import ResearchRow from "@/components/ResearchRow";
import TestimonialRow from "@/components/TestimonialRow";
import SkillRow from "@/components/SkillRow";
import EducationRow from "@/components/EducationRow";
import CertificateRow from "@/components/CertificateRow";
import InquiryRow from "@/components/InquiryRow";
import GuestbookRow from "@/components/GuestbookRow";

export default async function AdminDashboard() {
  const session = await auth();

  if (!session) {
    redirect("/admin/login");
  }

  const inquiries = await prisma.inquiry.findMany({ orderBy: { createdAt: "desc" } });
  const projects = await prisma.project.findMany({ orderBy: { order: "asc" } });
  const researchPosts = await prisma.researchPost.findMany({ orderBy: { createdAt: "desc" } });
  const testimonials = await prisma.testimonial.findMany({ orderBy: { createdAt: "desc" } });
  const skills = await prisma.skill.findMany({ orderBy: { order: "asc" } });
  const education = await prisma.education.findMany({ orderBy: { order: "asc" } });
  const certificates = await prisma.certificate.findMany({ orderBy: { order: "asc" } });
  const guestbookEntries = await prisma.guestbookEntry.findMany({ orderBy: { createdAt: "desc" } });
  const siteConfig = await prisma.siteConfig.findUnique({ where: { id: "main" } });

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <h1 className="text-2xl font-bold mb-2">Welcome, Admin</h1>
      <p className="text-neutral-400 mb-10">Logged in as: {session.user?.email}</p>

      <section className="mb-12">
        <h2 className="text-xl font-semibold mb-4">Site Content</h2>
        <EditAboutForm
          text1={siteConfig?.aboutText1 || ""}
          text2={siteConfig?.aboutText2 || ""}
        />
      </section>

      <section className="mb-12">
        <h2 className="text-xl font-semibold mb-4">Client Inquiries ({inquiries.length})</h2>
        <div className="space-y-3">
          {inquiries.length === 0 && <p className="text-neutral-500">No inquiries yet.</p>}
          {inquiries.map((inquiry) => (
            <InquiryRow key={inquiry.id} inquiry={inquiry} />
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-xl font-semibold mb-4">Projects ({projects.length})</h2>
        <AddProjectForm />
        <div className="space-y-3">
          {projects.map((project) => (
            <ProjectRow key={project.id} project={project} />
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-xl font-semibold mb-4">Skills &amp; Stack ({skills.length})</h2>
        <AddSkillForm />
        <div className="space-y-3">
          {skills.map((skill) => (
            <SkillRow key={skill.id} skill={skill} />
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-xl font-semibold mb-4">Education &amp; Internships ({education.length})</h2>
        <AddEducationForm />
        <div className="space-y-3">
          {education.map((entry) => (
            <EducationRow key={entry.id} entry={entry} />
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-xl font-semibold mb-4">Certificates ({certificates.length})</h2>
        <AddCertificateForm />
        <div className="space-y-3">
          {certificates.map((cert) => (
            <CertificateRow key={cert.id} cert={cert} />
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-xl font-semibold mb-4">Research Posts ({researchPosts.length})</h2>
        <AddResearchForm />
        <div className="space-y-3">
          {researchPosts.map((post) => (
            <ResearchRow key={post.id} post={post} />
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-xl font-semibold mb-4">Testimonials ({testimonials.length})</h2>
        <AddTestimonialForm />
        <div className="space-y-3">
          {testimonials.map((testimonial) => (
            <TestimonialRow key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold mb-4">Guestbook ({guestbookEntries.length})</h2>
        <div className="space-y-3">
          {guestbookEntries.length === 0 && <p className="text-neutral-500">No messages yet.</p>}
          {guestbookEntries.map((entry) => (
            <GuestbookRow key={entry.id} entry={entry} />
          ))}
        </div>
      </section>
    </div>
  );
}