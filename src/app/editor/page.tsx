'use client';
import { useState } from 'react';

const navItems = [
  { icon: 'edit_note', label: 'Edit', active: false },
  { icon: 'description', label: 'Drafts', active: true },
  { icon: 'image', label: 'Media', active: false },
  { icon: 'bar_chart', label: 'Stats', active: false },
  { icon: 'settings', label: 'Settings', active: false },
];

const suggestions = [
  { id: 1, text: 'Consider making your intro more engaging.' },
  { id: 2, text: 'The word very is used 4 times. Want alternatives?' },
];

export default function EditorPage() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  return (
    <div className="bg-background text-on-background font-body min-h-screen flex antialiased">
      <nav className="bg-white font-heading font-bold h-screen border-r-4 border-black shadow-brutal flex flex-col p-6 space-y-8 sticky top-0 shrink-0 hidden md:flex w-20 items-center">
        <div className="flex items-center gap-md"><div className="w-10 h-10 rounded-full border-2 border-primary bg-surface-container-high flex items-center justify-center text-sm font-bold">SD</div></div>
        <button className="doodle-button w-full py-sm px-md flex items-center justify-center gap-sm"><span className="material-symbols-outlined">add</span></button>
        <div className="flex-1 space-y-sm">
          {navItems.map((item) => (<a key={item.label} href="#" className={"flex items-center p-md rounded-lg transition-all justify-center " + (item.active ? "bg-zinc-100 border-2 border-black" : "text-zinc-600 hover:text-black hover:bg-zinc-50")}><span className={"material-symbols-outlined " + (item.active ? "fill" : "")}>{item.icon}</span></a>))}
        </div>
        <div className="border-t-2 border-dashed border-outline pt-md space-y-sm">
          <a href="#" className="flex items-center p-md rounded-lg text-zinc-600 hover:text-black hover:bg-zinc-50 transition-all justify-center"><span className="material-symbols-outlined">help_outline</span></a>
          <a href="#" className="flex items-center p-md rounded-lg text-zinc-600 hover:text-black hover:bg-zinc-50 transition-all justify-center"><span className="material-symbols-outlined">logout</span></a>
        </div>
      </nav>
      <main className="flex-1 flex flex-col min-h-screen overflow-hidden">
        <div className="flex-1 flex overflow-hidden">
          <div className="flex-1 overflow-y-auto p-xl relative">
            <div className="max-w-3xl mx-auto space-y-lg">
              <div className="relative group">
                <input className="doodle-input font-heading text-4xl md:text-5xl font-bold text-primary placeholder-primary-fixed-dim bg-transparent py-md custom-cursor w-full tracking-tight" placeholder="A catchy title goes here..." type="text" value={title} onChange={(e) => setTitle(e.target.value)} />
                <div className="absolute bottom-0 left-0 w-full h-1 bg-primary transform scale-x-0 group-focus-within:scale-x-100 transition-transform origin-left"></div>
              </div>
              <div className="flex gap-sm items-center flex-wrap">
                <span className="material-symbols-outlined text-outline">label</span>
                <div className="px-sm py-xs border border-primary rounded-full font-body text-xs font-semibold hover:bg-surface-container-highest cursor-pointer transition-colors">Design</div>
                <div className="px-sm py-xs border border-primary rounded-full font-body text-xs font-semibold hover:bg-surface-container-highest cursor-pointer transition-colors">Sketchbook</div>
                <button className="px-sm py-xs border border-dashed border-outline rounded-full font-body text-xs font-semibold text-outline hover:text-primary hover:border-primary transition-colors flex items-center gap-xs"><span className="material-symbols-outlined text-[14px]">add</span> Add Tag</button>
              </div>
              <div className="doodle-border bg-surface-container-lowest p-lg min-h-[500px] relative flex flex-col">
                <svg className="absolute -top-4 -right-4 w-12 h-12 rotate-12 mix-blend-multiply" viewBox="0 0 50 50"><path d="M 25 5 L 28 18 L 42 15 L 30 25 L 35 40 L 25 30 L 15 40 L 20 25 L 8 15 L 22 18 Z" fill="none" stroke="black" strokeWidth="2.5" strokeLinejoin="round"/></svg>
                <textarea className="doodle-input w-full min-h-[400px] resize-none font-body text-lg text-on-surface custom-cursor leading-relaxed flex-1" placeholder="Start writing your thoughts here..." value={content} onChange={(e) => setContent(e.target.value)}></textarea>
                <div className="mt-md pt-md border-t-2 border-dashed border-outline flex items-center justify-between">
                  <div className="flex items-center gap-sm">
                    <button className="p-xs hover:bg-surface-variant rounded-md transition-colors" title="Bold"><span className="material-symbols-outlined font-bold">format_bold</span></button>
                    <button className="p-xs hover:bg-surface-variant rounded-md transition-colors" title="Italic"><span className="material-symbols-outlined">format_italic</span></button>
                    <button className="p-xs hover:bg-surface-variant rounded-md transition-colors" title="Underline"><span className="material-symbols-outlined">format_underlined</span></button>
                    <div className="w-px h-6 bg-outline mx-xs"></div>
                    <button className="p-xs hover:bg-surface-variant rounded-md transition-colors" title="Link"><span className="material-symbols-outlined">link</span></button>
                    <button className="p-xs hover:bg-surface-variant rounded-md transition-colors" title="Image"><span className="material-symbols-outlined">image</span></button>
                    <button className="p-xs hover:bg-surface-variant rounded-md transition-colors" title="Quote"><span className="material-symbols-outlined">format_quote</span></button>
                  </div>
                  <button className="doodle-button flex items-center gap-xs px-md py-xs font-bold text-sm"><span className="material-symbols-outlined text-[18px]">magic_button</span> AI Polish</button>
                </div>
              </div>
            </div>
          </div>
          <div className="w-80 border-l-2 border-dashed border-outline bg-surface p-lg flex-col shrink-0 overflow-y-auto hidden lg:flex">
            <div className="flex items-center gap-md mb-lg">
              <svg viewBox="0 0 40 40" className="w-10 h-10"><rect x="8" y="10" width="24" height="20" rx="4" fill="none" stroke="black" strokeWidth="2"/><circle cx="16" cy="20" r="2" fill="black"/><circle cx="24" cy="20" r="2" fill="black"/><line x1="14" y1="27" x2="26" y2="27" stroke="black" strokeWidth="1.5"/></svg>
              <h3 className="font-heading text-xl font-semibold text-primary">Doodle Assistant</h3>
            </div>
            <div className="flex-1 space-y-md">
              {suggestions.map((s) => (<div key={s.id} className="bg-surface-container-lowest border-2 border-primary rounded-xl p-md relative group cursor-pointer hover:bg-surface-bright transition-colors shadow-sm"><p className="font-body text-base text-on-surface mb-sm">{s.text}</p><div className="flex justify-end gap-sm opacity-0 group-hover:opacity-100 transition-opacity"><button className="p-xs text-secondary hover:bg-secondary-fixed rounded" title="Accept"><span className="material-symbols-outlined text-[18px]">check</span></button><button className="p-xs text-error hover:bg-error-container rounded" title="Dismiss"><span className="material-symbols-outlined text-[18px]">close</span></button></div></div>))}
            </div>
            <div className="mt-xl pt-lg border-t-4 border-solid border-black space-y-md">
              <button className="doodle-button w-full py-md font-heading text-xl font-semibold rounded-full">Save Draft</button>
              <button className="doodle-button w-full py-md font-heading text-xl font-semibold bg-secondary text-on-secondary hover:bg-primary hover:text-on-primary rounded-full">Publish Now</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}