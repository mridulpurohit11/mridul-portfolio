import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { z } from "zod";
import { Resend } from "resend";
import { ratelimit } from "@/lib/ratelimit";

const resend = new Resend(process.env.RESEND_API_KEY);

const inquirySchema = z.object({
  clientName: z.string().min(1).max(100),
  contact: z.string().min(1).max(150),
  projectType: z.string().min(1).max(150),
  budgetRange: z.string().max(100).optional(),
  timeline: z.string().max(100).optional(),
  requirementText: z.string().min(1).max(3000),
});

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for") ?? "unknown";
  const { success } = await ratelimit.limit(ip);
  if (!success) {
    return NextResponse.json({ error: "Too many requests. Please try again in a minute." }, { status: 429 });
  }

  const body = await request.json();
  const parsed = inquirySchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  const { clientName, contact, projectType, budgetRange, timeline, requirementText } = parsed.data;

  const inquiry = await prisma.inquiry.create({
    data: {
      clientName,
      contact,
      projectType,
      budgetRange: budgetRange || "Not specified",
      timeline: timeline || "Not specified",
      requirementText,
    },
  });

  try {
    await resend.emails.send({
      from: "Portfolio Inquiry <onboarding@resend.dev>",
      to: "mridulpurohit89@gmail.com",
      subject: `New inquiry from ${clientName}`,
      html: `
        <h2>New client inquiry</h2>
        <p><strong>Name:</strong> ${clientName}</p>
        <p><strong>Contact:</strong> ${contact}</p>
        <p><strong>Project type:</strong> ${projectType}</p>
        <p><strong>Budget:</strong> ${budgetRange || "Not specified"}</p>
        <p><strong>Timeline:</strong> ${timeline || "Not specified"}</p>
        <p><strong>Details:</strong></p>
        <p>${requirementText}</p>
      `,
    });
  } catch (err) {
    console.error("Email send failed:", err);
  }

  return NextResponse.json({ success: true, id: inquiry.id });
}