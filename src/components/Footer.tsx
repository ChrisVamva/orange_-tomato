import { Link } from 'react-router-dom';

interface FooterProps {
  isDarkMode: boolean;
}

export const Footer = ({ isDarkMode }: FooterProps) => {
  return (
    <footer className={`border-t-2 ${isDarkMode ? 'bg-zinc-900 border-zinc-700' : 'bg-white border-zinc-900'}`}>
      <div className="max-w-7xl mx-auto px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <h3 className="text-xl font-black tracking-tighter uppercase italic text-orange-500 dark:text-orange-400">
            Orange Tomato
          </h3>
          <nav aria-label="Trust" className="flex items-center gap-5">
            <Link
              to="/method/"
              className={`text-[10px] font-bold uppercase tracking-widest hover:underline focus-visible:outline-3 focus-visible:outline-orange-500 focus-visible:outline-offset-2 ${isDarkMode ? 'text-zinc-400 hover:text-orange-400' : 'text-zinc-600 hover:text-orange-600'}`}
            >
              Method
            </Link>
            <Link
              to="/about/disclosure/"
              className={`text-[10px] font-bold uppercase tracking-widest hover:underline focus-visible:outline-3 focus-visible:outline-orange-500 focus-visible:outline-offset-2 ${isDarkMode ? 'text-zinc-400 hover:text-orange-400' : 'text-zinc-600 hover:text-orange-600'}`}
            >
              Disclosure
            </Link>
            <Link
              to="/about/"
              className={`text-[10px] font-bold uppercase tracking-widest hover:underline focus-visible:outline-3 focus-visible:outline-orange-500 focus-visible:outline-offset-2 ${isDarkMode ? 'text-zinc-400 hover:text-orange-400' : 'text-zinc-600 hover:text-orange-600'}`}
            >
              About
            </Link>
          </nav>
          <nav aria-label="Discover" className="flex items-center gap-5">
            <a
              href="/rss.xml"
              className={`text-[10px] font-bold uppercase tracking-widest hover:underline focus-visible:outline-3 focus-visible:outline-orange-500 focus-visible:outline-offset-2 ${isDarkMode ? 'text-zinc-400 hover:text-orange-400' : 'text-zinc-600 hover:text-orange-600'}`}
            >
              RSS
            </a>
            <Link
              to="/subscribe/"
              className={`text-[10px] font-bold uppercase tracking-widest hover:underline focus-visible:outline-3 focus-visible:outline-orange-500 focus-visible:outline-offset-2 ${isDarkMode ? 'text-zinc-400 hover:text-orange-400' : 'text-zinc-600 hover:text-orange-600'}`}
            >
              Subscribe
            </Link>
            <Link
              to="/start-here/"
              className={`text-[10px] font-bold uppercase tracking-widest hover:underline focus-visible:outline-3 focus-visible:outline-orange-500 focus-visible:outline-offset-2 ${isDarkMode ? 'text-zinc-400 hover:text-orange-400' : 'text-zinc-600 hover:text-orange-600'}`}
            >
              Start here
            </Link>
            <a
              href="https://x.com/infosted"
              target="_blank"
              rel="me noopener"
              className={`text-[10px] font-bold uppercase tracking-widest hover:underline focus-visible:outline-3 focus-visible:outline-orange-500 focus-visible:outline-offset-2 ${isDarkMode ? 'text-zinc-400 hover:text-orange-400' : 'text-zinc-600 hover:text-orange-600'}`}
            >
              X
            </a>
          </nav>
          {/* Copyright line: zinc-400 on white fails AA (2.56:1), and zinc-500 on
              zinc-900 fails too (3.67:1). Swapped branches keep the zinc
              intent and pass in both themes (4.83 / 6.91). */}
          <p className={`text-[10px] font-bold uppercase tracking-widest ${isDarkMode ? 'text-zinc-400' : 'text-zinc-500'}`}>
            © 2026 Orange Tomato — Honest numbers about the future
          </p>
        </div>
      </div>
    </footer>
  );
};
