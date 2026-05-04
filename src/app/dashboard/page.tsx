'use client';
import { useState } from 'react';
import Link from 'next/link';

const navLinks = [
  { icon: 'dashboard', label: 'Overview', active: true },
  { icon: 'article', label: 'Posts', active: false },
  { icon: 'bar_chart', label: 'Analytics', active: false },
  { icon: 'settings', label: 'Settings', active: false },
];

const stats = [
  { label: 'Total Views', value: '14,289', change: '+12.5%', up: true },
  { label: 'Engagement', value: '3,492', change: '+8.2%', up: true },
  { label: 'New Doodles', value: '24', change: '-2.1%', up: false },
];

const calDays = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
const days = Array.from({length:30},(_,i)=>i+1);

export default function DashboardPage() {
  const [msg, setMsg] = useState('');
  return (
    <div className="bg-background text-on-background font-body min-h-screen flex antialiased">
      <aside className="bg-white font-heading font-bold h-screen border-r-4 border-black shadow-brutal flex flex-col p-6 w-64 sticky top-0 shrink-0 hidden md:flex">
        <div className="flex items-center gap-3 mb-8">
          <svg viewBox="0 0 40 40" className="w-8 h-8"><circle cx="20" cy="20" r="15" fill="none" stroke="black" strokeWidth="2.5"/><circle cx="14" cy="17" r="2" fill="black"/><circle cx="26" cy="17" r="2" fill="black"/><path d="M 13 25 Q 20 32 27 25" fill="none" stroke="black" strokeWidth="2"/></svg>
          <span className="text-lg font-black">Doodle Hub</span>
        </div>
        <nav className="flex-1 space-y-2">
          {navLinks.map((link) => (<a key={link.label} href="#" className={"flex items-center gap-3 px-4 py-3 rounded-lg transition-all " + (link.active ? "bg-zinc-100 border-2 border-black font-black" : "text-zinc-600 hover:text-black hover:bg-zinc-50")}><span className={"material-symbols-outlined " + (link.active ? "fill" : "")}>{link.icon}</span>{link.label}</a>))}
        </nav>
        <div className="border-t-2 border-dashed border-outline pt-4">
          <Link href="/editor" className="doodle-button w-full py-3 font-heading text-base flex items-center justify-center gap-2 rounded-full"><span className="material-symbols-outlined">draw</span>Start Drawing</Link>
        </div>
      </aside>
      <main className="flex-1 flex flex-col min-h-screen overflow-hidden">
        <header className="bg-white border-b-4 border-black shadow-brutal flex justify-between items-center px-6 py-4">
          <h1 className="font-heading text-3xl font-black tracking-tight uppercase">Silly Doodles</h1>
          <div className="flex items-center gap-4">
            <div className="doodle-border bg-surface-container-lowest px-3 py-1.5 flex items-center gap-2">
              <span className="material-symbols-outlined text-outline text-sm">search</span>
              <input className="doodle-input font-body text-sm" placeholder="Search..." type="text"/>
            </div>
            <div className="w-10 h-10 rounded-full brutal-border bg-surface-container-high flex items-center justify-center font-heading font-bold text-sm">SD</div>
          </div>
        </header>
        <div className="flex-1 overflow-y-auto p-lg">
          <div className="max-w-container-max mx-auto space-y-lg">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {stats.map((stat) => (<div key={stat.label} className="brutal-card p-lg brutal-card-hover"><p className="font-body text-sm text-on-surface-variant font-semibold uppercase tracking-wide mb-2">{stat.label}</p><p className="font-heading text-4xl font-bold text-primary mb-1">{stat.value}</p><p className={"font-body text-sm font-semibold " + (stat.up ? "text-green-600" : "text-error")}>{stat.change}</p></div>))}
            </div>
            <div className="brutal-card p-lg">
              <h2 className="font-heading text-2xl font-semibold text-primary mb-md">Traffic Overview</h2>
              <div className="h-48 bg-surface-container-low rounded-lg flex items-end justify-around px-4 pb-4 gap-2">
                {[40,65,45,80,55,70,90,60,75,50,85,95].map((h,i) => (<div key={i} className="flex-1 bg-secondary rounded-t-md transition-all hover:bg-primary cursor-pointer animate-pulse-subtle" style={{height:h+"%",animationDelay:(i*100)+"ms"}}></div>))}
              </div>
              <div className="flex justify-between mt-2 text-xs text-on-surface-variant font-body px-4">
                <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span>
              </div>
            </div>
            <div className="brutal-card p-lg">
              <h2 className="font-heading text-2xl font-semibold text-primary mb-md">September 2024</h2>
              <div className="grid grid-cols-7 gap-1">
                {calDays.map((d) => (<div key={d} className="text-center font-body text-xs font-semibold text-on-surface-variant py-2">{d}</div>))}
                <div></div>
                {days.map((d) => (<div key={d} className={"text-center font-body text-sm py-2 rounded-md cursor-pointer transition-colors hover:bg-surface-container-high " + ([5,12,19,26].includes(d) ? "bg-secondary text-on-secondary rounded-lg font-semibold" : "")}>{d}</div>))}
              </div>
            </div>
          </div>
        </div>
        <div className="fixed bottom-6 right-6 z-50">
          <div className="brutal-card p-4 w-72">
            <div className="flex items-center gap-2 mb-3">
              <svg viewBox="0 0 30 30" className="w-8 h-8 animate-bounce-gentle"><rect x="5" y="8" width="20" height="14" rx="3" fill="none" stroke="black" strokeWidth="2"/><circle cx="11" cy="15" r="1.5" fill="black"/><circle cx="19" cy="15" r="1.5" fill="black"/><line x1="9" y1="19" x2="21" y2="19" stroke="black" strokeWidth="1.5"/></svg>
              <h3 className="font-heading text-base font-semibold">Doodle Assistant</h3>
            </div>
            <div className="bg-surface-container-low rounded-md p-2 mb-2 h-16 overflow-y-auto"><p className="text-sm text-on-surface-variant italic">Need help with your doodles?</p></div>
            <div className="flex gap-1">
              <input className="flex-1 bg-surface-container-lowest brutal-border rounded-md px-2 py-1 text-sm focus:border-[3px] focus:outline-none" placeholder="Ask me..." type="text" value={msg} onChange={(e) => setMsg(e.target.value)}/>
              <button className="bg-primary text-white brutal-border rounded-md px-2 py-1 hover:bg-secondary transition-colors"><span className="material-symbols-outlined text-sm">send</span></button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}