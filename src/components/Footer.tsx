export default function Footer() {
  return (
    <footer className="border-t border-neutral-900 px-6 py-10 text-center text-neutral-500 text-sm">
      <p className="mb-3">© {new Date().getFullYear()} Mridul Krishna Purohit. All rights reserved.</p>
      <div className="flex gap-6 justify-center">
        <a href="https://github.com/mridulpurohit11" target="_blank" className="hover:text-violet-400 transition">GitHub</a>
        <a href="https://www.linkedin.com/in/mridul-purohit-77488435a" target="_blank" className="hover:text-violet-400 transition">LinkedIn</a>
        <a href="/research" className="hover:text-violet-400 transition">Research</a>
        <a href="mailto:mridulpurohit89@gmail.com" className="hover:text-violet-400 transition">Email</a>
      </div>
    </footer>
  );
}