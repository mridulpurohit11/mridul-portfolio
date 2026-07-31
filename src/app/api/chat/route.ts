import Anthropic from "@anthropic-ai/sdk";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { ratelimit } from "@/lib/ratelimit";

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SYSTEM_PROMPT = `You are a helpful assistant on Mridul Krishna Purohit's portfolio website. 
Mridul is a full-stack developer and student at Graphic Era Hill University, Dehradun. 
He has built Project LOOP (a SaaS feedback intelligence platform using Next.js, Prisma, PostgreSQL) 
and a Dijkstra Pathfinding Visualizer. 
Answer visitor questions about his skills, projects, and how to get in touch. 
If you don't know something specific, say so and suggest they use the contact form on the site. 
Keep answers short and friendly.`;

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for") ?? "unknown";
  const { success } = await ratelimit.limit(ip);
  if (!success) {
    return NextResponse.json({ error: "Too many requests. Please try again in a minute." }, { status: 429 });
  }

  const body = await request.json();
  const { message } = body;

  if (!message) {
    return NextResponse.json({ error: "Message is required" }, { status: 400 });
  }

  const response = await anthropic.messages.create({
    model: "claude-sonnet-4-5",
    max_tokens: 300,
    system: SYSTEM_PROMPT,
    messages: [{ role: "user", content: message }],
  });

  const textBlock = response.content.find((block) => block.type === "text");
  const reply = textBlock && "text" in textBlock ? textBlock.text : "Sorry, I could not process that.";

  await prisma.chatLog.create({
    data: { visitorQuestion: message, aiResponse: reply },
  });

  return NextResponse.json({ reply });
}