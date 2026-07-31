import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { z } from "zod";
import { ratelimit } from "@/lib/ratelimit";

const guestbookSchema = z.object({
  name: z.string().min(1).max(60),
  message: z.string().min(1).max(300),
});

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for") ?? "unknown";
  const { success } = await ratelimit.limit(ip);
  if (!success) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  const body = await request.json();
  const parsed = guestbookSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid input" }, { status: 400 });

  const entry = await prisma.guestbookEntry.create({
    data: { name: parsed.data.name, message: parsed.data.message, approved: false },
  });
  return NextResponse.json({ success: true, entry });
}

export async function GET() {
  const entries = await prisma.guestbookEntry.findMany({
    where: { approved: true },
    orderBy: { createdAt: "desc" },
    take: 20,
  });
  return NextResponse.json({ entries });
}