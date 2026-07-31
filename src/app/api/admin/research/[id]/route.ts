import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const body = await request.json();
  const { title, content, tags, publish, mediaUrl, mediaType } = body;

  const post = await prisma.researchPost.update({
    where: { id },
    data: {
      title,
      content,
      tags: typeof tags === "string" ? tags.split(",").map((t: string) => t.trim()) : tags,
      mediaUrl: mediaUrl || null,
      mediaType: mediaType || null,
      publishedAt: publish ? new Date() : null,
    },
  });

  return NextResponse.json({ success: true, post });
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  await prisma.researchPost.delete({ where: { id } });
  return NextResponse.json({ success: true });
}