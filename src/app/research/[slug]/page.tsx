export const dynamic = "force-dynamic";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";

export default async function ResearchPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await prisma.researchPost.findUnique({ where: { slug } });

  if (!post || !post.publishedAt) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-black text-white px-6 py-24 max-w-2xl mx-auto">
      <Link href="/research" className="text-green-400 text-sm font-mono hover:text-green-300 mb-8 inline-block">
        &larr; back_to_research
      </Link>
      <h1 className="text-3xl font-bold mb-3 mt-4">{post.title}</h1>
      <p className="text-neutral-500 text-sm mb-10 font-mono">{post.publishedAt?.toLocaleDateString()}</p>
      {post.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-10">
          {post.tags.map((tag) => (
            <span key={tag} className="text-xs bg-green-500/10 border border-green-500/20 text-green-400 px-2.5 py-1 rounded-md">{tag}</span>
          ))}
        </div>
      )}
      <div className="text-neutral-300 leading-relaxed whitespace-pre-line border-t border-neutral-800 pt-8">{post.content}</div>
    </main>
  );
}