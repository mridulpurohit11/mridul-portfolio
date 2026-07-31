import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json();
  const { name, role, message } = body;
  if (!name || !message) return NextResponse.json({ error: "Missing fields" }, { status: 400 });

  const testimonial = await prisma.testimonial.create({
    data: { name, role: role || null, message, approved: true },
  });
  return NextResponse.json({ success: true, testimonial });
}