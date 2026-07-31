import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const body = await request.json();
  const { title, description, techStack, status, liveUrl, githubUrl } = body;

  const project = await prisma.project.update({
    where: { id },
    data: {
      title,
      description,
      techStack: typeof techStack === "string" ? techStack.split(",").map((t: string) => t.trim()) : techStack,
      status,
      liveUrl: liveUrl || null,
      githubUrl: githubUrl || null,
    },
  });

  return NextResponse.json({ success: true, project });
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  await prisma.project.delete({ where: { id } });

  return NextResponse.json({ success: true });
}