import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json();
  const { title, institution, type, startDate, endDate, description } = body;
  if (!title || !institution) return NextResponse.json({ error: "Missing fields" }, { status: 400 });

  const entry = await prisma.education.create({
    data: { title, institution, type: type || "education", startDate, endDate, description, order: 0 },
  });
  return NextResponse.json({ success: true, entry });
}