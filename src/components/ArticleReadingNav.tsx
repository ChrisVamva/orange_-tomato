import { useEffect, useState } from 'react';
import type { ArticleSection } from '../content/articleSections';

interface ArticleReadingNavProps {
  sections: ArticleSection[];
  isDarkMode: boolean;
  showProgress: boolean;
}

function clampPercent(value: number): number {
  if (Number.isNaN(value)) return 0;
  return Math.min(100, Math.max(0, value));
}

// Sticky "On this page" table of contents with an optional reading-progress
// bar. Narrow screens get a compact native disclosure; sm+ shows the full
// list. Progress is derived from the #article-body element and every
// listener/frame is released on unmount. Renders nothing without sections.
// isDarkMode is accepted (plan interface) but theming flows through the
// `.article-page-dark` ancestor per the house convention (see About.tsx):
// Tailwind `dark:` tracks the OS preference, the wrong signal here.
export const ArticleReadingNav = ({ sections, showProgress }: ArticleReadingNavProps) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!showProgress) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const body = document.getElementById('article-body');
      if (!body) {
        setProgress(0);
        return;
      }
      const total = body.offsetHeight - window.innerHeight;
      const read = Math.min(Math.max(-body.getBoundingClientRect().top, 0), Math.max(total, 0));
      setProgress(clampPercent(total > 0 ? (read / total) * 100 : 0));
    };
    const schedule = () => {
      if (frame === 0) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame !== 0) cancelAnimationFrame(frame);
    };
  }, [showProgress]);

  // A TOC jump from inside the open narrow disclosure would leave the tall
  // open box covering the target heading, so close it on activation. The
  // disclosure itself stays native and uncontrolled; this only collapses it
  // after the user picks a destination.
  useEffect(() => {
    const nav = document.querySelector('.article-reading-nav');
    if (!nav) return;
    const onClick = (event: Event) => {
      const link = (event.target as HTMLElement).closest('a[href^="#"]');
      if (!link) return;
      const disclosure = link.closest('details');
      if (disclosure) disclosure.open = false;
    };
    nav.addEventListener('click', onClick);
    return () => nav.removeEventListener('click', onClick);
  }, []);

  if (sections.length === 0) return null;

  const listClass = 'article-toc-list mt-3 grid gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2';
  const linkClass =
    'article-toc-link focus-visible:outline-3 focus-visible:outline-orange-500 focus-visible:outline-offset-2';

  return (
    <nav
      aria-label="On this page"
      className="article-reading-nav sticky top-0 z-10 border-2 border-black bg-white px-5 py-4"
    >
      {showProgress && (
        <div
          className="article-progress mb-3 h-1.5 w-full overflow-hidden rounded"
          role="progressbar"
          aria-label="Reading progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
        >
          <div className="h-full bg-orange-500 transition-[width]" style={{ width: `${progress}%` }} />
        </div>
      )}
      {/* Narrow screens: compact native disclosure (keyboard-operable, no
          React state to desync from hydration; the nav collapses it after
          a destination is picked). */}
      <details className="sm:hidden">
        <summary className="cursor-pointer text-xs font-bold uppercase tracking-widest">
          On this page ({sections.length})
        </summary>
        <ol className={listClass}>
          {sections.map((section) => (
            <li key={`compact-${section.id}`}>
              <a className={linkClass} href={`#${section.id}`}>
                {section.title}
              </a>
            </li>
          ))}
        </ol>
      </details>
      {/* sm and up: the full sticky list. */}
      <div className="hidden sm:block">
        <p className="text-xs font-bold uppercase tracking-widest">On this page</p>
        <ol className={listClass}>
          {sections.map((section) => (
            <li key={`full-${section.id}`}>
              <a className={linkClass} href={`#${section.id}`}>
                {section.title}
              </a>
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
};
