import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { title, description, techStack, status, liveUrl, githubUrl } = body;

  if (!title || !description) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const project = await prisma.project.create({
    data: {
      title,
      description,
      techStack: techStack.split(",").map((t: string) => t.trim()),
      status: status || "in_progress",
      liveUrl: liveUrl || null,
      githubUrl: githubUrl || null,
      order: 0,
    },
  });

  return NextResponse.json({ success: true, project });
}