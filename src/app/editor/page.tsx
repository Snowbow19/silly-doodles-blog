'use client';
import { useState } from 'react';
import Link from 'next/link';
import Toast from '@/components/Toast';

const navItems = [
  { icon: 'edit_note', label: 'Edit', active: true, href: '/editor' },
  { icon: 'description', label: 'Drafts', active: false, href: '/blog' },
  { icon: 'bar_chart', label: 'Stats', active: false, href: '/dashboard' },
];

const suggestions = [
  { id: 1, text: 'Consider making your intro more engaging.' },
  { id: 2, text: 'The word "very" is used 4 times. Want alternatives?' },
  { id: 3, text: 'This paragraph could use a concrete example.' },
];

export default function EditorPage() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'error' } | null>(null);
  const [polishing, setPolishing] = useState(false);

  const handleSaveDraft = () => {
    if (!title && !content) {
      setToast({ message: 'Nothing to save yet!', type: 'info' });
      return;
    }
    setToast({ message: 'Draft saved successfully!', type: 'success' });
  };

  const handlePublish = () => {
    if (!title || !content) {
      setToast({ message: 'Please add a title and content before publishing.', type: 'error' });
      return;
    }
    setToast({ message: 'Published! Redirecting to blog...', type: 'success' });
    setTimeout(() => {
      window.location.href = '/blog';
    }, 2000);
  };

  const handleAIPolish = () => {
    if (!content) {
      setToast({ message: 'Write something first, then I can polish it!', type: 'info' });
      return;
    }
    setPolishing(true);
    setTimeout(() => {
      setPolishing(false);
      setToast({ message: 'AI has polished your content! (Demo mode)', type: 'success' });
    }, 1500);
  };

  return (
    <div className="bg-background text-on-background font-body min-h-screen flex antialiased">
      {/* Left sidebar */}
      <nav className="bg-white font-heading font-bold h-screen border-r-4 border-black shadow-brutal flex flex-col p-4 space-y-6 sticky top-0 shrink-0 hidden md:flex w-20 items-center">
        <Link href="/" className="flex items-center gap-md">
          <div className="w-10 h-10 rounded-full border-2 border-primary bg-surface-container-high flex items-center justify-center text-sm font-bold">SD</div>
        </Link>
        <div className="flex-1 space-y-sm">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center p-md rounded-lg transition-all justify-center ${item.active ? 'bg-zinc-100 border-2 border-black' : 'text-zinc-600 hover:text-black hover:bg-zinc-50'}`}
            >
              <span className={`material-symbols-outlined ${item.active ? 'fill' : ''}`}>{item.icon}</span>
            </Link>
          ))}
        </div>
        <div className="border-t-2 border-dashed border-outline pt-md space-y-sm">
          <Link href="/" className="flex items-center p-md rounded-lg text-zinc-600 hover:text-black hover:bg-zinc-50 transition-all justify-center">
            <span className="material-symbols-outlined">home</span>
          </Link>
        </div>
      </nav>

      {/* Main editor */}
      <main className="flex-1 flex flex-col min-h-screen overflow-hidden">
        <div className="flex-1 flex overflow-hidden">
          <div className="flex-1 overflow-y-auto p-lg relative">
            <div className="max-w-3xl mx-auto space-y-lg">
              {/* Title */}
              <div className="relative group">
                <input
                  className="font-heading text-3xl md:text-4xl font-bold text-primary placeholder-primary-fixed-dim bg-transparent py-md w-full tracking-tight border-b-2 border-transparent focus:border-primary focus:outline-none transition-colors"
                  placeholder="A catchy title goes here..."
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              {/* Tags */}
              <div className="flex gap-sm items-center flex-wrap">
                <span className="material-symbols-outlined text-outline">label</span>
                <div className="px-sm py-xs border border-primary rounded-full font-body text-xs font-semibold hover:bg-surface-container-highest cursor-pointer transition-colors">Design</div>
                <div className="px-sm py-xs border border-primary rounded-full font-body text-xs font-semibold hover:bg-surface-container-highest cursor-pointer transition-colors">Sketchbook</div>
                <button className="px-sm py-xs border border-dashed border-outline rounded-full font-body text-xs font-semibold text-outline hover:text-primary hover:border-primary transition-colors flex items-center gap-xs">
                  <span className="material-symbols-outlined text-[14px]">add</span> Add Tag
                </button>
              </div>

              {/* Content area */}
              <div className="doodle-border bg-surface-container-lowest p-lg min-h-[400px] relative flex flex-col">
                <svg className="absolute -top-4 -right-4 w-12 h-12 rotate-12 mix-blend-multiply" viewBox="0 0 50 50">
                  <path d="M 25 5 L 28 18 L 42 15 L 30 25 L 35 40 L 25 30 L 15 40 L 20 25 L 8 15 L 22 18 Z" fill="none" stroke="black" strokeWidth="2.5" strokeLinejoin="round" />
                </svg>
                <textarea
                  className="w-full min-h-[300px] resize-none font-body text-lg text-on-surface leading-relaxed flex-1 border-none outline-none bg-transparent"
                  placeholder="Start writing your thoughts here..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                />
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
                  <button
                    className={`doodle-button flex items-center gap-xs px-md py-xs font-bold text-sm ${polishing ? 'animate-pulse-subtle' : ''}`}
                    onClick={handleAIPolish}
                    disabled={polishing}
                  >
                    <span className="material-symbols-outlined text-[18px]">{polishing ? 'hourglass_empty' : 'magic_button'}</span>
                    {polishing ? 'Polishing...' : 'AI Polish'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right sidebar */}
          <div className="w-80 border-l-2 border-dashed border-outline bg-surface p-lg flex-col shrink-0 overflow-y-auto hidden lg:flex">
            <div className="flex items-center gap-md mb-lg">
              <svg viewBox="0 0 40 40" className="w-10 h-10">
                <rect x="8" y="10" width="24" height="20" rx="4" fill="none" stroke="black" strokeWidth="2" />
                <circle cx="16" cy="20" r="2" fill="black" />
                <circle cx="24" cy="20" r="2" fill="black" />
                <line x1="14" y1="27" x2="26" y2="27" stroke="black" strokeWidth="1.5" />
              </svg>
              <h3 className="font-heading text-xl font-semibold text-primary">Doodle Assistant</h3>
            </div>

            <div className="flex-1 space-y-md mb-lg">
              {suggestions.map((s) => (
                <div key={s.id} className="bg-surface-container-lowest border-2 border-primary rounded-xl p-md relative group cursor-pointer hover:bg-surface-bright transition-colors shadow-sm">
                  <p className="font-body text-sm text-on-surface mb-sm">{s.text}</p>
                  <div className="flex justify-end gap-sm opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-xs text-secondary hover:bg-secondary-fixed rounded" title="Accept">
                      <span className="material-symbols-outlined text-[18px]">check</span>
                    </button>
                    <button className="p-xs text-error hover:bg-error-container rounded" title="Dismiss">
                      <span className="material-symbols-outlined text-[18px]">close</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t-4 border-solid border-black space-y-md pt-md">
              <button className="doodle-button w-full py-sm font-heading text-base font-semibold rounded-full" onClick={handleSaveDraft}>Save Draft</button>
              <button className="doodle-button w-full py-sm font-heading text-base font-semibold bg-secondary text-on-secondary hover:bg-primary hover:text-on-primary rounded-full" onClick={handlePublish}>Publish Now</button>
            </div>
          </div>
        </div>
      </main>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}
