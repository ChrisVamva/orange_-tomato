import { Link } from 'react-router-dom';
import {
  POST_COVER_ALT,
  POST_COVER_DARK,
  POST_COVERS,
  formatDate,
  tagSlug,
  type ArticleEntry,
} from '../content/articles';
import { CARD_SIZES, FEATURED_SIZES, POST_COVER_DIMS, responsiveSrcset } from '../content/imageDimensions';

interface DeepDiveCardProps {
  entry: ArticleEntry;
  isDarkMode: boolean;
  /** Full-width lead tile whose poster is the page-1 LCP artwork. */
  featured?: boolean;
}

/** Deep Dive card: same structure as the standard-post card, but the kicker
 * is always an explicit `Deep Dive` label. Artwork precedence matches
 * PostCard: the registered poster raster (light/dark swapped by theme),
 * else none. */
export const DeepDiveCard = ({ entry, isDarkMode, featured = false }: DeepDiveCardProps) => {
  const slug = entry.meta.slug;
  // Dark poster only when the theme is dark AND a dark file is registered;
  // an unregistered dark path would 404 into a broken image.
  const cover = isDarkMode ? POST_COVER_DARK[slug] ?? POST_COVERS[slug] : POST_COVERS[slug];
  const dimensions = POST_COVER_DIMS[slug];
  const srcset = cover && dimensions ? responsiveSrcset(cover, dimensions.width, [480, 800, 1200]) : undefined;
  const sizes = srcset ? (featured ? FEATURED_SIZES : CARD_SIZES) : undefined;

  return (
    <article className={`h-full border-2 ${isDarkMode ? 'border-orange-500 bg-black' : 'border-black bg-white'} flex flex-col`}>
      {cover ? (
        <span className="block">
          <img
            src={cover}
            alt={POST_COVER_ALT[slug] ?? ''}
            data-featured-lead={featured ? 'true' : undefined}
            className={`w-full aspect-[21/10] object-cover border-b-2 ${isDarkMode ? 'border-orange-500' : 'border-black'}`}
            fetchPriority={featured ? 'high' : undefined}
            width={dimensions?.width}
            height={dimensions?.height}
            srcSet={srcset}
            sizes={sizes}
          />
        </span>
      ) : null}
      <div className="p-4 flex flex-col flex-1">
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
        <h2 className={`mt-2 ${featured ? 'text-4xl' : 'text-xl line-clamp-2 min-h-[2.75em]'} font-black tracking-tight leading-snug`}>
          <Link
            to={`/articles/${slug}`}
            className={`transition-colors focus-visible:outline-3 focus-visible:outline-orange-500 focus-visible:outline-offset-4 ${isDarkMode ? 'text-white hover:text-orange-400' : 'text-black hover:text-orange-500'}`}
          >
            {entry.meta.title.replace(' | Orange Tomato', '')}
          </Link>
        </h2>
        <p className={`mt-2 text-sm leading-relaxed min-h-[4.5em] line-clamp-3 ${featured ? 'max-w-3xl ' : ''}${isDarkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
          {entry.meta.excerpt}
        </p>
        <p className="mt-auto pt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-sm">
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
