import Link from 'next/link';
import { notFound } from 'next/navigation';
import { blogPosts } from '@/lib/blog-data';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PillTag from '@/components/PillTag';

export function generateStaticParams() {
  return blogPosts.map((post) => ({ id: post.id }));
}

export default function BlogPostPage({ params }: { params: { id: string } }) {
  const post = blogPosts.find((p) => p.id === params.id);
  if (!post) notFound();

  const otherPosts = blogPosts.filter((p) => p.id !== post.id).slice(0, 2);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 max-w-3xl mx-auto w-full px-6 py-10">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1 font-body text-sm text-on-surface-variant hover:text-primary transition-colors mb-8"
        >
          <span className="material-symbols-outlined text-lg">arrow_back</span>
          Back to all posts
        </Link>

        <article>
          <div className="flex gap-2 mb-4">
            {post.tags.map((tag) => (
              <PillTag key={tag}>{tag}</PillTag>
            ))}
          </div>

          <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary tracking-tight mb-4">
            {post.title}
          </h1>

          <div className="flex items-center gap-4 text-sm font-body text-on-surface-variant mb-8">
            <span>{post.date}</span>
            <span className="w-1 h-1 rounded-full bg-on-surface-variant" />
            <span>{post.readTime}</span>
          </div>

          <div className="w-full h-48 bg-surface-container-high brutal-border rounded-lg flex items-center justify-center mb-8">
            <svg viewBox="0 0 200 100" className="w-48 h-24 opacity-30">
              <path d="M 10 80 Q 50 20 90 50 Q 130 80 170 30 L 190 50" fill="none" stroke="black" strokeWidth="3" />
            </svg>
          </div>

          <div className="font-body text-lg text-on-surface leading-relaxed space-y-6">
            {post.content.split('\n\n').map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </article>

        <hr className="dashed-divider" />

        <section>
          <h2 className="font-heading text-2xl font-semibold text-primary mb-6">More Doodles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherPosts.map((p) => (
              <Link
                key={p.id}
                href={`/blog/${p.id}`}
                className="brutal-card p-5 brutal-card-hover group"
              >
                <div className="flex gap-2 mb-3">
                  {p.tags.map((tag) => (
                    <PillTag key={tag}>{tag}</PillTag>
                  ))}
                </div>
                <h3 className="font-heading text-lg font-semibold text-primary mb-2 group-hover:text-secondary transition-colors">
                  {p.title}
                </h3>
                <p className="font-body text-sm text-on-surface-variant">{p.excerpt}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
