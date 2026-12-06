import { Link, useParams } from 'react-router-dom';
import type { ReactNode } from 'react';
import { getArticle } from '../content/articles';
import { HUB_NAME_TO_SLUG, TOPIC_HUBS, getHub } from '../content/topics';

interface TopicsProps {
  isDarkMode: boolean;
}

/**
 * Render hub cross-link text verbatim, linkifying only the hub names
 * to their hub routes. No wording is added, removed, or reordered here.
 */
const HUB_NAME_PATTERN = new RegExp(
  `(${HUB_NAME_TO_SLUG.map(([name]) => name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`,
  'g',
);

function renderCrossLinks(text: string): ReactNode[] {
  const parts = text.split(HUB_NAME_PATTERN);
  return parts.map((part, index) => {
    const target = HUB_NAME_TO_SLUG.find(([name]) => name === part)?.[1];
    if (target) {
      return (
        <Link
          key={index}
          to={`/topics/${target}/`}
          className="underline decoration-orange-500 decoration-2 underline-offset-2 hover:text-orange-500 dark:hover:text-orange-400 focus-visible:outline-3 focus-visible:outline-orange-500 focus-visible:outline-offset-2 transition-colors"
        >
          {part}
        </Link>
      );
    }
    return <span key={index}>{part}</span>;
  });
}

export const Topics = ({ isDarkMode }: TopicsProps) => {
  const { hub } = useParams<{ hub?: string }>();
  const selected = getHub(hub);

  if (hub) {
    if (!selected) {
      return (
        <div className="max-w-3xl mx-auto px-8 py-24 text-center">
          <h2 className="text-4xl font-black tracking-tight uppercase italic text-orange-500 dark:text-orange-400 mb-6">
            Topic not found
          </h2>
          <p className="text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            The topic hub you are looking for does not exist or has moved.
          </p>
          <Link to="/topics/" className="btn-brutalist mt-8">
            Back to Topics
          </Link>
        </div>
      );
    }

    return (
      <div className="max-w-3xl mx-auto px-6 sm:px-8 py-16">
        <p className="text-xs font-bold uppercase tracking-widest text-orange-500 dark:text-orange-400 mb-3">
          <Link to="/topics/" className="hover:underline focus-visible:outline-3 focus-visible:outline-orange-500 focus-visible:outline-offset-2">
            All topics
          </Link>
        </p>
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight uppercase italic text-orange-500 dark:text-orange-400 mb-8">
          {selected.title}
        </h1>
        <p className={`text-lg leading-relaxed mb-12 ${isDarkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
          {selected.intro}
        </p>

        <h2 className="text-2xl font-black tracking-tight uppercase border-b-2 border-black dark:border-orange-500 pb-2 mb-6 text-black dark:text-white">
          In this hub
        </h2>
        <ol className="space-y-6 mb-12">
          {selected.spokes.map((spoke) => {
            const entry = getArticle(spoke.slug);
            if (!entry) return null;
            return (
              <li key={spoke.slug}>
                <Link
                  to={`/articles/${spoke.slug}/`}
                  className={`block text-xl font-bold leading-snug hover:text-orange-500 dark:hover:text-orange-400 focus-visible:outline-3 focus-visible:outline-orange-500 focus-visible:outline-offset-2 transition-colors ${isDarkMode ? 'text-white' : 'text-black'}`}
                >
                  {entry.meta.title.replace(' | Orange Tomato', '')}
                </Link>
                <p className={`mt-1.5 leading-relaxed ${isDarkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
                  {spoke.note}
                </p>
              </li>
            );
          })}
        </ol>

        <h2 className="text-2xl font-black tracking-tight uppercase border-b-2 border-black dark:border-orange-500 pb-2 mb-6 text-black dark:text-white">
          Related hubs
        </h2>
        <p className={`leading-relaxed mb-12 ${isDarkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
          {renderCrossLinks(selected.crossLinks)}
        </p>

        {selected.scopeNote && (
          <>
            <h2 className="text-2xl font-black tracking-tight uppercase border-b-2 border-black dark:border-orange-500 pb-2 mb-6 text-black dark:text-white">
              Scope note
            </h2>
            <p className={`leading-relaxed mb-12 ${isDarkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
              {selected.scopeNote}
            </p>
          </>
        )}

        <p className="text-xs font-bold uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mb-12">
          {selected.asOf}
        </p>

        {/* Subscribe/Method entry-point placement slots (decision OPEN: slots only, no copy). */}
        <div data-placement-slot="subscribe" />
        <div data-placement-slot="method" />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-6 sm:px-8 py-16">
      <h1 className="text-4xl sm:text-5xl font-black tracking-tight uppercase italic text-orange-500 dark:text-orange-400 mb-8">
        Topics
      </h1>
      <ul className="divide-y-2 divide-black dark:divide-orange-500 border-y-2 border-black dark:border-orange-500">
        {TOPIC_HUBS.map((hubEntry) => (
          <li key={hubEntry.slug} className="py-6">
            <h2 className="text-xl sm:text-2xl font-black tracking-tight leading-snug">
              <Link
                to={`/topics/${hubEntry.slug}/`}
                className="text-black dark:text-white hover:text-orange-500 dark:hover:text-orange-400 focus-visible:outline-3 focus-visible:outline-orange-500 focus-visible:outline-offset-2 transition-colors"
              >
                {hubEntry.title}
              </Link>
            </h2>
            <p className="mt-2 text-xs font-bold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
              {hubEntry.spokes.length} article{hubEntry.spokes.length === 1 ? '' : 's'}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
};
