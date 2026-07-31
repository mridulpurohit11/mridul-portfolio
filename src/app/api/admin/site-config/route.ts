import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function PATCH(request: Request) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json();
  const { aboutText1, aboutText2 } = body;

  const config = await prisma.siteConfig.upsert({
    where: { id: "main" },
    update: { aboutText1, aboutText2 },
    create: { id: "main", aboutText1, aboutText2 },
  });

  return NextResponse.json({ success: true, config });
}