import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json();
  const { title, issuer, fileUrl, fileType } = body;
  if (!title || !fileUrl) return NextResponse.json({ error: "Missing fields" }, { status: 400 });

  const cert = await prisma.certificate.create({
    data: { title, issuer: issuer || null, fileUrl, fileType: fileType || "image", order: 0 },
  });
  return NextResponse.json({ success: true, cert });
}