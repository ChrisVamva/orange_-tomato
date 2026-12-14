import { Link } from 'react-router-dom';
import { formatDate, tagSlug, type ArticleEntry } from '../content/articles';
import { DIAGRAM_COVERS } from '../content/diagramCovers';
import { DiagramCover } from './DiagramCover';

interface DeepDiveCardProps {
  entry: ArticleEntry;
  isDarkMode: boolean;
  /** Full-width lead tile whose DiagramCover is the page-1 LCP artwork. */
  featured?: boolean;
}

/** Deep Dive card: same structure as the standard-post card, but the kicker
 * is always an explicit `Deep Dive` label and the only artwork is the code
 * diagram cover (same-asset reuse in the card slot). Photo covers and
 * image-model art are never used here. */
export const DeepDiveCard = ({ entry, isDarkMode, featured = false }: DeepDiveCardProps) => {
  const slug = entry.meta.slug;
  const diagramCover = DIAGRAM_COVERS[slug];

  return (
    <article className={`h-full border-2 ${isDarkMode ? 'border-orange-500 bg-black' : 'border-black bg-white'} flex flex-col`}>
      {diagramCover ? (
        <DiagramCover data={diagramCover} featured={featured} isDarkMode={isDarkMode} />
      ) : null}
      <div className="p-6 flex flex-col flex-1">
        <p className={`flex flex-wrap gap-x-2 text-xs font-bold uppercase tracking-widest ${isDarkMode ? 'text-orange-400' : 'text-orange-600'}`}>
          <span>Deep Dive</span>
          {entry.meta.tags.map((tag) => (
            <span key={tag}>
              <span aria-hidden="true">· </span>
              <Link
                to={`/tags/${tagSlug(tag)}`}
                className="hover:underline focus-visible:outline-3 focus-visible:outline-orange-500 focus-visible:outline-offset-2"
              >
                {tag}
              </Link>
            </span>
          ))}
        </p>
        <h2 className={`mt-2 ${featured ? 'text-4xl' : 'text-xl'} font-black tracking-tight leading-snug`}>
          <Link
            to={`/articles/${slug}`}
            className={`transition-colors focus-visible:outline-3 focus-visible:outline-orange-500 focus-visible:outline-offset-4 ${isDarkMode ? 'text-white hover:text-orange-400' : 'text-black hover:text-orange-500'}`}
          >
            {entry.meta.title.replace(' | Orange Tomato', '')}
          </Link>
        </h2>
        <p className={`mt-3 text-sm leading-relaxed flex-1 ${featured ? 'max-w-3xl ' : ''}${isDarkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
          {entry.meta.excerpt}
        </p>
        <p className="mt-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-sm">
          <span className={`font-bold uppercase tracking-wide ${isDarkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
            {formatDate(entry.meta.date)} · {entry.readTimeMinutes} min read
          </span>
          <Link
            to={`/articles/${slug}`}
            className={`font-bold transition-colors focus-visible:outline-3 focus-visible:outline-orange-500 focus-visible:outline-offset-2 ${isDarkMode ? 'text-white hover:text-orange-400' : 'text-black hover:text-orange-500'}`}
          >
            Read story <span aria-hidden="true">↗</span>
          </Link>
        </p>
      </div>
    </article>
  );
};
