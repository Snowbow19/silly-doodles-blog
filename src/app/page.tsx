import Link from "next/link";
import Footer from "@/components/Footer";

export default function StartPage() {
  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col font-heading relative overflow-x-hidden">
      <main className="flex-grow flex flex-col items-center justify-center p-gutter relative z-10">
        {/* Background Decorative Doodles */}
        <div className="absolute top-10 left-10 w-32 h-32 opacity-20 pointer-events-none hidden md:block">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle cx="50" cy="40" r="25" fill="none" stroke="black" strokeWidth="3"/>
            <circle cx="40" cy="35" r="3" fill="black"/>
            <circle cx="60" cy="35" r="3" fill="black"/>
            <path d="M 40 50 Q 50 58 60 50" fill="none" stroke="black" strokeWidth="2"/>
            <line x1="30" y1="15" x2="35" y2="5" stroke="black" strokeWidth="2"/>
            <line x1="50" y1="12" x2="50" y2="2" stroke="black" strokeWidth="2"/>
            <line x1="70" y1="15" x2="65" y2="5" stroke="black" strokeWidth="2"/>
          </svg>
        </div>
        <div className="absolute bottom-10 right-10 w-40 h-40 opacity-20 pointer-events-none hidden md:block">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <rect x="25" y="20" width="50" height="60" rx="3" fill="none" stroke="black" strokeWidth="3"/>
            <path d="M 35 45 L 65 45" stroke="black" strokeWidth="2"/>
            <path d="M 35 55 L 55 55" stroke="black" strokeWidth="2"/>
          </svg>
        </div>

        {/* Hero Section */}
        <header className="text-center mb-xl max-w-container-max mx-auto relative">
          <div className="absolute -top-12 -left-8 w-16 h-16 transform -rotate-12">
            <svg viewBox="0 0 50 50" className="w-full h-full">
              <path d="M 25 5 L 28 20 L 43 17 L 31 27 L 38 42 L 25 32 L 12 42 L 19 27 L 7 17 L 22 20 Z" fill="none" stroke="black" strokeWidth="2.5" strokeLinejoin="round"/>
            </svg>
          </div>
          <h1 className="font-heading text-5xl md:text-6xl font-bold text-primary mb-sm relative inline-block tracking-tight">
            Welcome to My Doodle Hub
            <span className="absolute -bottom-2 left-0 w-full h-3 bg-yellow-400 transform -skew-x-12 opacity-60"></span>
          </h1>
          <p className="font-body text-lg text-on-surface-variant max-w-2xl mx-auto mt-4">
            Where messy thoughts and rough sketches find a home. Pick a path below to explore the ink.
          </p>
        </header>

        {/* Bento Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-container-max mx-auto w-full px-4">
          <Link href="/blog" className="group relative bg-surface-container-lowest brutal-border brutal-shadow p-lg flex flex-col items-center justify-center text-center transition-all duration-300 brutal-card-hover overflow-hidden h-80 hover-wiggle">
            <div className="absolute top-0 right-0 w-20 h-20 bg-orange-400 opacity-10 rounded-bl-full -z-10 transition-transform group-hover:scale-150"></div>
            <div className="w-32 h-32 mb-6 transform group-hover:-translate-y-2 group-hover:rotate-3 transition-transform duration-300 relative z-10 animate-float">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <rect x="15" y="10" width="70" height="80" rx="5" fill="none" stroke="black" strokeWidth="3"/>
                <line x1="25" y1="30" x2="75" y2="30" stroke="black" strokeWidth="2"/>
                <line x1="25" y1="45" x2="65" y2="45" stroke="black" strokeWidth="2"/>
                <line x1="25" y1="60" x2="55" y2="60" stroke="black" strokeWidth="2"/>
              </svg>
            </div>
            <h2 className="font-heading text-2xl font-semibold text-primary mb-xs">Resource Sharing</h2>
            <span className="font-body text-xs text-on-surface-variant uppercase tracking-widest font-semibold">(Browse Posts)</span>
            <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2 text-orange-500">
              <span className="font-body font-bold">Explore</span>
              <span className="material-symbols-outlined text-xl">arrow_forward</span>
            </div>
          </Link>

          <Link href="/about" className="group relative bg-surface-container-lowest brutal-border brutal-shadow p-lg flex flex-col items-center justify-center text-center transition-all duration-300 brutal-card-hover overflow-hidden h-80 md:-translate-y-6 hover-wiggle">
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-yellow-400 opacity-20 rounded-tr-full -z-10 transition-transform group-hover:scale-150"></div>
            <div className="w-32 h-32 mb-6 transform group-hover:scale-110 transition-transform duration-300 relative z-10 animate-float">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <path d="M 15 45 L 50 15 L 85 45 L 85 90 L 15 90 Z" fill="none" stroke="black" strokeWidth="3" strokeLinejoin="round"/>
                <rect x="38" y="60" width="24" height="30" fill="none" stroke="black" strokeWidth="2"/>
              </svg>
            </div>
            <h2 className="font-heading text-2xl font-semibold text-primary mb-xs">My Home</h2>
            <span className="font-body text-xs text-on-surface-variant uppercase tracking-widest font-semibold">(Personal Page)</span>
            <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2 text-primary">
              <span className="font-body font-bold">Enter</span>
              <span className="material-symbols-outlined text-xl">arrow_forward</span>
            </div>
          </Link>

          <Link href="/dashboard" className="group relative bg-surface-container-lowest brutal-border brutal-shadow p-lg flex flex-col items-center justify-center text-center transition-all duration-300 brutal-card-hover overflow-hidden h-80 hover-wiggle">
            <div className="absolute inset-0 bg-gradient-to-br from-transparent to-green-400/10 opacity-0 group-hover:opacity-100 transition-opacity -z-10"></div>
            <div className="w-32 h-32 mb-6 transform group-hover:translate-x-2 transition-transform duration-300 relative z-10 animate-float">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <circle cx="35" cy="40" r="18" fill="none" stroke="black" strokeWidth="3"/>
                <circle cx="65" cy="40" r="18" fill="none" stroke="black" strokeWidth="3"/>
                <circle cx="35" cy="37" r="2" fill="black"/>
                <circle cx="65" cy="37" r="2" fill="black"/>
                <path d="M 30 45 Q 35 50 40 45" fill="none" stroke="black" strokeWidth="1.5"/>
                <path d="M 60 45 Q 65 50 70 45" fill="none" stroke="black" strokeWidth="1.5"/>
              </svg>
            </div>
            <h2 className="font-heading text-2xl font-semibold text-primary mb-xs">Work with Me</h2>
            <span className="font-body text-xs text-on-surface-variant uppercase tracking-widest font-semibold">(Connect)</span>
            <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2 text-green-600">
              <span className="font-body font-bold">Connect</span>
              <span className="material-symbols-outlined text-xl">arrow_forward</span>
            </div>
          </Link>
        </section>
      </main>
      <Footer />
    </div>
  );
}
