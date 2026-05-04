'use client';
import { useState } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PillTag from '@/components/PillTag';
import ChatWidget from '@/components/ChatWidget';
import { blogPosts } from '@/lib/blog-data';

const allTags = Array.from(new Set(blogPosts.flatMap((p) => p.tags)));

export default function BlogPage() {
  const [search, setSearch] = useState('');
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch =
      search === '' ||
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(search.toLowerCase());
    const matchesTag = !activeTag || post.tags.includes(activeTag);
    return matchesSearch && matchesTag;
  });

  const featured = filteredPosts.find((p) => p.featured);
  const others = filteredPosts.filter((p) => !p.featured);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <div className="flex-1 flex flex-col md:flex-row max-w-container-max mx-auto w-full px-4 md:px-gutter py-lg gap-gutter">
        <main className="flex-1 flex flex-col gap-lg">
          <div className="mb-md">
            <h1 className="font-heading text-3xl md:text-4xl font-bold text-primary tracking-tight">Doodle Thoughts</h1>
            <p className="font-body text-base text-on-surface-variant mt-sm">Ramblings, sketches, and occasional coherent ideas.</p>
          </div>

          {/* Search & Filter */}
          <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
            <div className="doodle-border bg-surface-container-lowest px-3 py-2 flex items-center gap-2 flex-1 w-full sm:w-auto">
              <span className="material-symbols-outlined text-outline text-sm">search</span>
              <input
                className="doodle-input font-body text-sm"
                placeholder="Search posts..."
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              <button
                className={`pill-tag cursor-pointer transition-colors ${!activeTag ? 'bg-primary text-on-primary' : 'border-primary hover:bg-primary hover:text-on-primary'}`}
                onClick={() => setActiveTag(null)}
              >
                All
              </button>
              {allTags.map((tag) => (
                <button
                  key={tag}
                  className={`pill-tag cursor-pointer transition-colors ${activeTag === tag ? 'bg-primary text-on-primary' : 'border-primary hover:bg-primary hover:text-on-primary'}`}
                  onClick={() => setActiveTag(activeTag === tag ? null : tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {filteredPosts.length === 0 && (
            <div className="brutal-card p-8 text-center">
              <span className="material-symbols-outlined text-4xl text-outline mb-2">search_off</span>
              <p className="font-body text-on-surface-variant">No posts found. Try a different search or tag.</p>
            </div>
          )}

          {/* Featured Post */}
          {featured && (
            <Link href={`/blog/${featured.id}`} className="block group">
              <article className="bg-surface-container-lowest brutal-border rounded-lg brutal-shadow brutal-card-hover p-md flex flex-col gap-md relative overflow-hidden">
                <div className="w-full h-48 bg-surface-container-high brutal-border rounded-md flex items-center justify-center">
                  <svg viewBox="0 0 200 100" className="w-48 h-24 opacity-30">
                    <path d="M 10 80 Q 50 20 90 50 Q 130 80 170 30 L 190 50" fill="none" stroke="black" strokeWidth="3" />
                  </svg>
                </div>
                <div>
                  <div className="flex gap-sm mb-sm">{featured.tags.map((tag) => (<PillTag key={tag}>{tag}</PillTag>))}</div>
                  <h2 className="font-heading text-2xl font-semibold text-primary mb-sm group-hover:text-secondary transition-colors">{featured.title}</h2>
                  <p className="font-body text-base text-on-surface-variant mb-md">{featured.excerpt}</p>
                  <span className="inline-flex items-center gap-1 font-heading text-xl text-secondary brutal-border px-4 py-2 rounded-lg group-hover:bg-secondary group-hover:text-white transition-colors w-max sketch-button-hover">
                    Read More <span className="material-symbols-outlined text-xl">arrow_forward</span>
                  </span>
                </div>
              </article>
            </Link>
          )}

          {/* Other Posts */}
          {others.map((post) => (
            <Link key={post.id} href={`/blog/${post.id}`} className="block group">
              <article className="bg-surface-container-lowest brutal-border rounded-lg brutal-shadow brutal-card-hover p-md flex flex-col md:flex-row gap-md relative overflow-hidden">
                <div className="w-full md:w-40 h-40 bg-surface-container-high brutal-border rounded-md shrink-0 flex items-center justify-center">
                  <svg viewBox="0 0 80 80" className="w-16 h-16 opacity-30"><circle cx="40" cy="35" r="15" fill="none" stroke="black" strokeWidth="2.5" /></svg>
                </div>
                <div className="flex flex-col justify-center">
                  <div className="flex gap-sm mb-sm">{post.tags.map((tag) => (<PillTag key={tag}>{tag}</PillTag>))}</div>
                  <h2 className="font-heading text-xl font-semibold text-primary mb-sm group-hover:text-secondary transition-colors">{post.title}</h2>
                  <p className="font-body text-sm text-on-surface-variant mb-2">{post.excerpt}</p>
                  <span className="font-body text-sm text-primary group-hover:text-secondary underline decoration-2 underline-offset-4 hand-drawn-underline">Read Post</span>
                </div>
              </article>
            </Link>
          ))}
        </main>

        <aside className="w-full md:w-80 shrink-0 flex flex-col gap-lg">
          <div className="bg-surface-container-low brutal-border rounded-lg p-md brutal-shadow">
            <ChatWidget title="Doodle-GPT" placeholder="Ask me anything about the blog..." height="h-32" />
          </div>

          <div className="bg-surface-container-lowest brutal-border rounded-lg p-md brutal-shadow">
            <div className="flex items-center gap-sm mb-sm">
              <svg viewBox="0 0 40 40" className="w-10 h-10">
                <circle cx="20" cy="16" r="8" fill="none" stroke="black" strokeWidth="2" />
                <path d="M 8 36 Q 20 26 32 36" fill="none" stroke="black" strokeWidth="2" />
              </svg>
              <div>
                <h3 className="font-heading text-lg font-semibold text-primary">About Me</h3>
                <p className="font-body text-xs text-on-surface-variant">Doodler, thinker, coffee enthusiast</p>
              </div>
            </div>
            <Link href="/about" className="font-body text-sm text-secondary hover:underline">Learn more</Link>
          </div>

          <div className="bg-surface-container-lowest brutal-border rounded-lg p-md brutal-shadow">
            <h3 className="font-heading text-xl font-semibold text-primary mb-sm flex items-center gap-sm"><span className="material-symbols-outlined">category</span> Tags</h3>
            <div className="flex flex-wrap gap-sm">
              {allTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setActiveTag(activeTag === tag ? null : tag)}
                  className={`px-3 py-1 text-sm font-body brutal-border rounded-full transition-colors hover-wiggle ${activeTag === tag ? 'bg-primary text-on-primary' : 'hover:bg-primary hover:text-white'}`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </aside>
      </div>
      <Footer />
    </div>
  );
}
