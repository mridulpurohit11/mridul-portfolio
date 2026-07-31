import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json();
  const { label, color, value } = body;
  if (!label || !value) return NextResponse.json({ error: "Missing fields" }, { status: 400 });

  const skill = await prisma.skill.create({ data: { label, color: color || "cyan", value, order: 0 } });
  return NextResponse.json({ success: true, skill });
}