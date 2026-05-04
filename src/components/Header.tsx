import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-white font-heading font-bold uppercase tracking-tight w-full top-0 border-b-4 border-black shadow-brutal flex justify-between items-center px-6 py-4 sticky z-50">
      <div className="flex items-center gap-4">
        <Link
          href="/"
          className="text-2xl font-black text-black underline decoration-4 underline-offset-4"
        >
          Silly Doodles
        </Link>
      </div>
      <nav className="hidden md:flex items-center gap-6">
        <Link
          href="/blog"
          className="text-black border-b-2 border-black pb-1 hover:bg-gray-100 hover:scale-[1.02] transition-transform active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
        >
          Thoughts
        </Link>
        <Link
          href="/blog"
          className="text-gray-500 hover:text-black hover:bg-gray-100 hover:scale-[1.02] transition-transform active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
        >
          Sketches
        </Link>
        <Link
          href="/dashboard"
          className="text-gray-500 hover:text-black hover:bg-gray-100 hover:scale-[1.02] transition-transform active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
        >
          Archive
        </Link>
      </nav>
      <div className="flex items-center gap-4">
        <button className="p-2 text-black hover:bg-gray-100 hover:scale-[1.02] transition-transform active:translate-x-[2px] active:translate-y-[2px] active:shadow-none rounded-full brutal-border">
          <span className="material-symbols-outlined">search</span>
        </button>
        <Link
          href="/editor"
          className="p-2 text-black hover:bg-gray-100 hover:scale-[1.02] transition-transform active:translate-x-[2px] active:translate-y-[2px] active:shadow-none rounded-full brutal-border"
        >
          <span className="material-symbols-outlined">draw</span>
        </Link>
        <div className="w-10 h-10 rounded-full brutal-border bg-surface-container-high flex items-center justify-center font-heading font-bold text-sm">
          SD
        </div>
      </div>
    </header>
  );
}
