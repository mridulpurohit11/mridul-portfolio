import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function ResearchPage() {
  const posts = await prisma.researchPost.findMany({
    where: { publishedAt: { not: null } },
    orderBy: { publishedAt: "desc" },
  });

  return (
    <main className="min-h-screen bg-black text-white px-6 py-24 max-w-3xl mx-auto">
      <div className="relative rounded-xl overflow-hidden border border-green-500/20 h-48 mb-10">
       <CodeVideo className="w-full h-full" />
        <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.25)" }}></div>
      </div>
      <h1 className="text-3xl font-bold mb-2">Research &amp; Thoughts</h1>
      <p className="text-neutral-500 mb-12">Notes and write-ups on things I am learning or building</p>

      {posts.length === 0 && (
        <p className="text-neutral-500">Nothing published yet. Check back soon.</p>
      )}

      <div className="space-y-6">
        {posts.map((post) => (
          <Link key={post.id} href={`/research/${post.slug}`} className="block border border-neutral-800 rounded-xl p-6 hover:border-green-500/50 transition">
            <h2 className="text-xl font-semibold mb-2">{post.title}</h2>
            <p className="text-neutral-500 text-sm">
              {post.publishedAt?.toLocaleDateString()}
            </p>
          </Link>
        ))}
      </div>
    </main>
  );
}