import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PillTag from "@/components/PillTag";

const blogPosts = [
  { id: 1, title: "The Anatomy of a Perfect Scribble", excerpt: "Sometimes the best ideas start as incomprehensible messes.", tags: ["#sketches", "#ideas"], featured: true },
  { id: 2, title: "Coffee, Ink, and Panic", excerpt: "My daily routine when faced with a blank canvas.", tags: ["#process"], featured: false },
  { id: 3, title: "Why I Draw Badly on Purpose", excerpt: "Perfectionism is the enemy of creativity.", tags: ["#rants", "#process"], featured: false },
  { id: 4, title: "The Tools I Cannot Live Without", excerpt: "A rundown of my favorite pens and notebooks.", tags: ["#tools"], featured: false },
];

const tags = ["#sketches", "#ideas", "#rants", "#process", "#tools"];

export default function BlogPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <div className="flex-1 flex flex-col md:flex-row max-w-container-max mx-auto w-full px-4 md:px-gutter py-lg gap-gutter">
        <main className="flex-1 flex flex-col gap-lg">
          <div className="mb-md">
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary tracking-tight">Doodle Thoughts</h1>
            <p className="font-body text-lg text-on-surface-variant mt-sm">Ramblings, sketches, and occasional coherent ideas.</p>
          </div>
          <article className="bg-surface-container-lowest brutal-border rounded-lg brutal-shadow brutal-card-hover p-md flex flex-col gap-md relative overflow-hidden group">
            <div className="w-full h-64 bg-surface-container-high brutal-border rounded-md flex items-center justify-center">
              <svg viewBox="0 0 200 100" className="w-48 h-24 opacity-30"><path d="M 10 80 Q 50 20 90 50 Q 130 80 170 30 L 190 50" fill="none" stroke="black" strokeWidth="3"/></svg>
            </div>
            <div>
              <div className="flex gap-sm mb-sm">{blogPosts[0].tags.map((tag) => (<PillTag key={tag}>{tag}</PillTag>))}</div>
              <h2 className="font-heading text-2xl font-semibold text-primary mb-sm">{blogPosts[0].title}</h2>
              <p className="font-body text-base text-on-surface-variant mb-md">{blogPosts[0].excerpt}</p>
              <a href="#" className="inline-flex items-center gap-1 font-heading text-xl text-secondary brutal-border px-4 py-2 rounded-lg hover:bg-secondary hover:text-white transition-colors w-max sketch-button-hover">Read More <span className="material-symbols-outlined text-xl">arrow_forward</span></a>
            </div>
          </article>
          {blogPosts.slice(1).map((post) => (
            <article key={post.id} className="bg-surface-container-lowest brutal-border rounded-lg brutal-shadow brutal-card-hover p-md flex flex-col md:flex-row gap-md relative overflow-hidden group">
              <div className="w-full md:w-48 h-48 bg-surface-container-high brutal-border rounded-md shrink-0 flex items-center justify-center">
                <svg viewBox="0 0 80 80" className="w-16 h-16 opacity-30"><circle cx="40" cy="35" r="15" fill="none" stroke="black" strokeWidth="2.5"/></svg>
              </div>
              <div className="flex flex-col justify-center">
                <div className="flex gap-sm mb-sm">{post.tags.map((tag) => (<PillTag key={tag}>{tag}</PillTag>))}</div>
                <h2 className="font-heading text-xl font-semibold text-primary mb-sm">{post.title}</h2>
                <p className="font-body text-base text-on-surface-variant mb-md">{post.excerpt}</p>
                <a href="#" className="font-body text-base text-primary hover:text-secondary underline decoration-2 underline-offset-4 hand-drawn-underline">Read Post</a>
              </div>
            </article>
          ))}
        </main>
        <aside className="w-full md:w-80 shrink-0 flex flex-col gap-lg">
          <div className="bg-surface-container-low brutal-border rounded-lg p-md brutal-shadow relative">
            <h3 className="font-heading text-xl font-semibold text-primary mb-sm flex items-center gap-sm"><span className="material-symbols-outlined">smart_toy</span> Doodle-GPT</h3>
            <p className="font-body text-base text-on-surface-variant mb-md">Ask me anything about the blog.</p>
            <div className="bg-surface-container-lowest brutal-border rounded-md p-sm h-32 mb-sm overflow-y-auto font-body text-on-surface flex flex-col justify-end"><div className="text-on-surface-variant italic mb-1 text-sm">Hello! How can I help you?</div></div>
            <div className="flex gap-xs"><input className="flex-1 bg-surface-container-lowest brutal-border rounded-md px-sm py-xs focus:border-[3px] focus:outline-none font-body text-sm" placeholder="Type a message..." type="text"/><button className="bg-primary text-white brutal-border rounded-md px-sm py-xs hover:bg-secondary transition-colors"><span className="material-symbols-outlined text-sm">send</span></button></div>
          </div>
          <div className="bg-surface-container-lowest brutal-border rounded-lg p-md brutal-shadow">
            <h3 className="font-heading text-xl font-semibold text-primary mb-sm flex items-center gap-sm"><span className="material-symbols-outlined">category</span> Tags</h3>
            <div className="flex flex-wrap gap-sm">{tags.map((tag) => (<a key={tag} href="#" className="px-3 py-1 text-sm font-body brutal-border rounded-full hover:bg-primary hover:text-white transition-colors hover-wiggle hand-drawn-underline">{tag}</a>))}</div>
          </div>
        </aside>
      </div>
      <Footer />
    </div>
  );
}
