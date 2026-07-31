import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center text-white px-6 text-center">
      <p className="text-violet-400 text-sm tracking-widest uppercase mb-4">404</p>
      <h1 className="text-3xl font-bold mb-4">This page does not exist</h1>
      <p className="text-neutral-400 mb-8">The page you are looking for may have been moved or removed.</p>
      <Link href="/" className="bg-violet-600 hover:bg-violet-700 px-6 py-3 rounded-lg transition">
        Back to home
      </Link>
    </main>
  );
}