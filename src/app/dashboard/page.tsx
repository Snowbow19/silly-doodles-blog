'use client';
import { useState } from 'react';
import Link from 'next/link';
import ChatWidget from '@/components/ChatWidget';

const navLinks = [
  { icon: 'dashboard', label: 'Overview', active: true, href: '/dashboard' },
  { icon: 'article', label: 'Posts', active: false, href: '/blog' },
  { icon: 'edit_note', label: 'Editor', active: false, href: '/editor' },
  { icon: 'home', label: 'Home', active: false, href: '/' },
];

const stats = [
  { label: 'Total Views', value: '14,289', change: '+12.5%', up: true },
  { label: 'Engagement', value: '3,492', change: '+8.2%', up: true },
  { label: 'New Doodles', value: '24', change: '-2.1%', up: false },
];

const calDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const days = Array.from({ length: 30 }, (_, i) => i + 1);
const postedDays = [5, 12, 19, 26];

export default function DashboardPage() {
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <div className="bg-background text-on-background font-body min-h-screen flex antialiased">
      {/* Sidebar */}
      <aside className="bg-white font-heading font-bold h-screen border-r-4 border-black shadow-brutal flex flex-col p-6 w-64 sticky top-0 shrink-0 hidden md:flex">
        <Link href="/" className="flex items-center gap-3 mb-8">
          <svg viewBox="0 0 40 40" className="w-8 h-8">
            <circle cx="20" cy="20" r="15" fill="none" stroke="black" strokeWidth="2.5" />
            <circle cx="14" cy="17" r="2" fill="black" />
            <circle cx="26" cy="17" r="2" fill="black" />
            <path d="M 13 25 Q 20 32 27 25" fill="none" stroke="black" strokeWidth="2" />
          </svg>
          <span className="text-lg font-black">Doodle Hub</span>
        </Link>
        <nav className="flex-1 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${link.active ? 'bg-zinc-100 border-2 border-black font-black' : 'text-zinc-600 hover:text-black hover:bg-zinc-50'}`}
            >
              <span className={`material-symbols-outlined ${link.active ? 'fill' : ''}`}>{link.icon}</span>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="border-t-2 border-dashed border-outline pt-4">
          <Link href="/editor" className="doodle-button w-full py-3 font-heading text-base flex items-center justify-center gap-2 rounded-full">
            <span className="material-symbols-outlined">draw</span>Start Drawing
          </Link>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 flex flex-col min-h-screen overflow-hidden">
        <header className="bg-white border-b-4 border-black shadow-brutal flex justify-between items-center px-6 py-4">
          <h1 className="font-heading text-2xl font-black tracking-tight uppercase">Silly Doodles</h1>
          <div className="flex items-center gap-4">
            <Link href="/" className="doodle-border bg-surface-container-lowest px-3 py-1.5 flex items-center gap-2 text-sm text-on-surface-variant hover:text-primary transition-colors">
              <span className="material-symbols-outlined text-sm">home</span>
              Home
            </Link>
            <div className="w-10 h-10 rounded-full brutal-border bg-surface-container-high flex items-center justify-center font-heading font-bold text-sm">SD</div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-lg">
          <div className="max-w-container-max mx-auto space-y-lg">
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {stats.map((stat) => (
                <div key={stat.label} className="brutal-card p-lg brutal-card-hover">
                  <p className="font-body text-sm text-on-surface-variant font-semibold uppercase tracking-wide mb-2">{stat.label}</p>
                  <p className="font-heading text-4xl font-bold text-primary mb-1">{stat.value}</p>
                  <p className={`font-body text-sm font-semibold ${stat.up ? 'text-green-600' : 'text-error'}`}>{stat.change}</p>
                </div>
              ))}
            </div>

            {/* Chart */}
            <div className="brutal-card p-lg">
              <h2 className="font-heading text-2xl font-semibold text-primary mb-md">Traffic Overview</h2>
              <div className="h-48 bg-surface-container-low rounded-lg flex items-end justify-around px-4 pb-4 gap-2">
                {[40, 65, 45, 80, 55, 70, 90, 60, 75, 50, 85, 95].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-secondary rounded-t-md transition-all hover:bg-primary cursor-pointer animate-pulse-subtle"
                    style={{ height: h + '%', animationDelay: (i * 100) + 'ms' }}
                  />
                ))}
              </div>
              <div className="flex justify-between mt-2 text-xs text-on-surface-variant font-body px-4">
                <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
                <span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span>
              </div>
            </div>

            {/* Calendar */}
            <div className="brutal-card p-lg">
              <h2 className="font-heading text-2xl font-semibold text-primary mb-md">Posting Calendar</h2>
              <div className="grid grid-cols-7 gap-1">
                {calDays.map((d) => (
                  <div key={d} className="text-center font-body text-xs font-semibold text-on-surface-variant py-2">{d}</div>
                ))}
                <div />
                {days.map((d) => (
                  <div
                    key={d}
                    className={`text-center font-body text-sm py-2 rounded-md cursor-pointer transition-colors hover:bg-surface-container-high ${postedDays.includes(d) ? 'bg-secondary text-on-secondary rounded-lg font-semibold' : ''}`}
                  >
                    {d}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Floating chat toggle */}
        <div className="fixed bottom-6 right-6 z-50">
          {chatOpen ? (
            <div className="brutal-card p-4 w-72 relative">
              <button
                className="absolute top-2 right-2 text-on-surface-variant hover:text-primary"
                onClick={() => setChatOpen(false)}
              >
                <span className="material-symbols-outlined text-lg">close</span>
              </button>
              <ChatWidget title="Doodle Assistant" placeholder="Ask me..." height="h-32" />
            </div>
          ) : (
            <button
              className="brutal-card p-3 hover:shadow-brutal-hover transition-all animate-bounce-gentle"
              onClick={() => setChatOpen(true)}
            >
              <svg viewBox="0 0 30 30" className="w-8 h-8">
                <rect x="5" y="8" width="20" height="14" rx="3" fill="none" stroke="black" strokeWidth="2" />
                <circle cx="11" cy="15" r="1.5" fill="black" />
                <circle cx="19" cy="15" r="1.5" fill="black" />
                <line x1="9" y1="19" x2="21" y2="19" stroke="black" strokeWidth="1.5" />
              </svg>
            </button>
          )}
        </div>
      </main>
    </div>
  );
}
