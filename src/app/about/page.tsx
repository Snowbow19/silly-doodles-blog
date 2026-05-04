import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 max-w-3xl mx-auto w-full px-6 py-10">
        <div className="mb-10 text-center">
          <div className="w-24 h-24 mx-auto mb-6 rounded-full brutal-border flex items-center justify-center bg-surface-container-lowest">
            <svg viewBox="0 0 80 80" className="w-16 h-16">
              <circle cx="40" cy="30" r="15" fill="none" stroke="black" strokeWidth="3" />
              <circle cx="34" cy="28" r="2" fill="black" />
              <circle cx="46" cy="28" r="2" fill="black" />
              <path d="M 34 35 Q 40 40 46 35" fill="none" stroke="black" strokeWidth="2" />
              <path d="M 25 55 Q 40 70 55 55" fill="none" stroke="black" strokeWidth="3" />
            </svg>
          </div>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary tracking-tight mb-4">
            Hey, I&apos;m the Doodler!
          </h1>
          <p className="font-body text-lg text-on-surface-variant">
            Welcome to my little corner of the internet where messy ideas become slightly-less-messy art.
          </p>
        </div>

        <section className="brutal-card p-8 mb-8">
          <h2 className="font-heading text-2xl font-semibold text-primary mb-4">What is Silly Doodles?</h2>
          <p className="font-body text-base text-on-surface leading-relaxed mb-4">
            Silly Doodles is a personal blog and creative journal. Here I share sketches, thoughts about
            the creative process, tool reviews, and the occasional rant about why perfectionism is overrated.
          </p>
          <p className="font-body text-base text-on-surface leading-relaxed">
            Nothing here is polished. That&apos;s the point. This is a space for raw ideas, honest reflections,
            and the kind of creative freedom that comes from not caring about what other people think.
          </p>
        </section>

        <section className="brutal-card p-8 mb-8">
          <h2 className="font-heading text-2xl font-semibold text-primary mb-4">A Few Things About Me</h2>
          <ul className="space-y-3 font-body text-base text-on-surface">
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-secondary mt-0.5">brush</span>
              I draw every day, even when the results are terrible (especially then)
            </li>
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-secondary mt-0.5">coffee</span>
              Fueled primarily by coffee and existential curiosity
            </li>
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-secondary mt-0.5">auto_stories</span>
              I believe sketchbooks are the most honest form of autobiography
            </li>
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-secondary mt-0.5">palette</span>
              Currently obsessed with ink, watercolors, and impossible geometry
            </li>
          </ul>
        </section>

        <section className="text-center">
          <h2 className="font-heading text-2xl font-semibold text-primary mb-4">Want to Collaborate?</h2>
          <p className="font-body text-base text-on-surface-variant mb-6">
            I&apos;m always open to fun projects, guest posts, or just chatting about art and creativity.
          </p>
          <Link
            href="/dashboard"
            className="doodle-button inline-flex items-center gap-2 px-6 py-3 font-heading text-base"
          >
            <span className="material-symbols-outlined">draw</span>
            Work with Me
          </Link>
        </section>
      </main>
      <Footer />
    </div>
  );
}
