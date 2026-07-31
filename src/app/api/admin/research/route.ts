import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json();
  const { title, content, tags, publish, mediaUrl, mediaType } = body;
  if (!title || !content) return NextResponse.json({ error: "Missing required fields" }, { status: 400 });

  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

  const post = await prisma.researchPost.create({
    data: {
      title,
      slug,
      content,
      tags: tags ? tags.split(",").map((t: string) => t.trim()) : [],
      mediaUrl: mediaUrl || null,
      mediaType: mediaType || null,
      publishedAt: publish ? new Date() : null,
    },
  });

  return NextResponse.json({ success: true, post });
}