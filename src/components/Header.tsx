'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-white font-heading font-bold uppercase tracking-tight w-full top-0 border-b-4 border-black shadow-brutal flex justify-between items-center px-6 py-4 sticky z-50">
      <div className="flex items-center gap-4">
        <Link href="/" className="text-2xl font-black text-black underline decoration-4 underline-offset-4">
          Silly Doodles
        </Link>
      </div>

      {/* Desktop nav */}
      <nav className="hidden md:flex items-center gap-6">
        <Link href="/blog" className="text-black border-b-2 border-black pb-1 hover:bg-gray-100 hover:scale-[1.02] transition-transform">
          Thoughts
        </Link>
        <Link href="/blog" className="text-gray-500 hover:text-black hover:bg-gray-100 hover:scale-[1.02] transition-transform">
          Sketches
        </Link>
        <Link href="/dashboard" className="text-gray-500 hover:text-black hover:bg-gray-100 hover:scale-[1.02] transition-transform">
          Dashboard
        </Link>
      </nav>

      <div className="flex items-center gap-4">
        <Link href="/blog" className="p-2 text-black hover:bg-gray-100 hover:scale-[1.02] transition-transform rounded-full brutal-border hidden md:flex">
          <span className="material-symbols-outlined">search</span>
        </Link>
        <Link href="/editor" className="p-2 text-black hover:bg-gray-100 hover:scale-[1.02] transition-transform rounded-full brutal-border hidden md:flex">
          <span className="material-symbols-outlined">draw</span>
        </Link>
        <Link href="/about" className="w-10 h-10 rounded-full brutal-border bg-surface-container-high flex items-center justify-center font-heading font-bold text-sm">
          SD
        </Link>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 text-black hover:bg-gray-100 rounded-full brutal-border"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="material-symbols-outlined">{menuOpen ? 'close' : 'menu'}</span>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-white border-b-4 border-black shadow-brutal flex flex-col p-4 md:hidden z-40">
          <Link href="/blog" className="py-3 px-4 font-heading text-base hover:bg-gray-100 rounded-lg" onClick={() => setMenuOpen(false)}>Thoughts</Link>
          <Link href="/blog" className="py-3 px-4 font-heading text-base hover:bg-gray-100 rounded-lg" onClick={() => setMenuOpen(false)}>Sketches</Link>
          <Link href="/dashboard" className="py-3 px-4 font-heading text-base hover:bg-gray-100 rounded-lg" onClick={() => setMenuOpen(false)}>Dashboard</Link>
          <Link href="/editor" className="py-3 px-4 font-heading text-base hover:bg-gray-100 rounded-lg" onClick={() => setMenuOpen(false)}>Editor</Link>
          <Link href="/about" className="py-3 px-4 font-heading text-base hover:bg-gray-100 rounded-lg" onClick={() => setMenuOpen(false)}>About</Link>
        </div>
      )}
    </header>
  );
}
