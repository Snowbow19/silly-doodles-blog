export default function Footer() {
  return (
    <footer className="bg-white text-black font-heading text-sm italic w-full border-t-2 border-black mt-auto py-8 px-6 flex flex-col md:flex-row justify-between items-center gap-4">
      <div>&copy; 2024 Silly Doodles. Drawn with love.</div>
      <nav className="flex gap-4">
        <a
          href="#"
          className="no-underline hover:text-red-500 hover:italic transition-colors"
        >
          Privacy
        </a>
        <a
          href="#"
          className="no-underline hover:text-red-500 hover:italic transition-colors"
        >
          Terms
        </a>
        <a
          href="#"
          className="no-underline hover:text-red-500 hover:italic transition-colors"
        >
          RSS Feed
        </a>
      </nav>
    </footer>
  );
}
