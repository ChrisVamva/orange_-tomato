import { Link, useParams } from 'react-router-dom';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { getArticle } from '../content/articles';
import { getArticleSections, getInlineSubscribeSourceLine, shouldShowReadingProgress } from '../content/articleSections';
import { ARTICLE_IMAGE_DIMS } from '../content/imageDimensions';
import { rehypeTableStyle } from '../rehypeTableStyle';
import { rehypeDiagramStyle } from '../rehypeDiagramStyle';
import { KeepReading } from '../components/KeepReading';
import { EarlierCoverage } from '../components/EarlierCoverage';
import { SubscribeSection } from '../components/SubscribeSection';
import { ArticleByline } from '../components/ArticleByline';
import { AuthorCard } from '../components/AuthorCard';
import { ArticleReadingNav } from '../components/ArticleReadingNav';

interface ArticleProps {
  isDarkMode: boolean;
}

// Flatten React children to text (for callout detection only).
function textOf(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(textOf).join('');
  if (node && typeof node === 'object' && 'props' in node) {
    return textOf((node as { props: { children?: ReactNode } }).props.children);
  }
  return '';
}

// Accessible copy-link control for one H2 section: copies the absolute
// section URL and reports copied/failed visibly (and to assistive tech via
// role="status"). The heading itself keeps its id, so it stays navigable.
const SectionCopyLink = ({ id }: { id: string }) => {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    };
  }, []);

  const copy = async () => {
    const url = `${window.location.origin}${window.location.pathname}#${id}`;
    try {
      await navigator.clipboard.writeText(url);
      setState('copied');
    } catch {
      setState('failed');
    }
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState('idle'), 2000);
  };

  return (
    <button
      type="button"
      onClick={() => void copy()}
      aria-label={`Copy link to section ${id}`}
      className="section-copy-link ml-3 align-middle text-xs font-bold uppercase tracking-widest focus-visible:outline-3 focus-visible:outline-orange-500 focus-visible:outline-offset-2"
    >
      <span role="status">{state === 'copied' ? 'Copied' : state === 'failed' ? 'Copy failed' : 'Copy link'}</span>
    </button>
  );
};

export const Article = ({ isDarkMode }: ArticleProps) => {
  const { slug } = useParams<{ slug?: string }>();
  const entry = slug ? getArticle(slug) : undefined;

  if (!entry) {
    return <ArticleNotFound />;
  }

  const { content } = entry;

  // LCP candidate: the first inline markdown image (the lead image). Matched
  // by src string comparison so server and client agree deterministically.
  // Plain const (no hook): the early return above would break hook order.
  const leadImageSrc = content.match(/!\[[^\]]*\]\(([^)\s]+)/)?.[1] ?? null;

  // 1-based source line of the article title H1, so the byline renders under
  // that heading only — deterministic across SSR and hydration (a mutable
  // "seen" flag would trip the react-hooks/immutability lint rule).
  const titleLine = content.split('\n').findIndex((line) => line.startsWith('# ')) + 1;

  // Sections are built once from the same Markdown the renderer sees; H2
  // elements resolve their anchor id by 1-based source line, so prerender
  // and hydration agree without render-order-dependent counters.
  const sections = getArticleSections(content);
  const sectionIdByLine = new Map(sections.map((section) => [section.sourceLine, section.id]));

  // One inline subscribe moment near the midpoint of the H2 sections on
  // articles at 8 minutes and above (Task 2.3); null keeps shorter articles
  // to the end-of-article form only. The h2 override renders it directly
  // above the midpoint heading, so prerender and hydration agree.
  const inlineSubscribeLine = getInlineSubscribeSourceLine(sections, entry.readTimeMinutes);

  return (
    <div className={`article-page ${isDarkMode ? 'article-page-dark' : ''}`}>
      <div className="article-shell">
        <ArticleReadingNav
          sections={sections}
          isDarkMode={isDarkMode}
          showProgress={shouldShowReadingProgress(entry.readTimeMinutes)}
        />
        <article className="article-prose" id="article-body">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeTableStyle, rehypeDiagramStyle]}
            components={{
              // The byline (avatar + name + date) sits under the article title
              // and above the lead image. It renders only for the H1 on the
              // title's source line, so a future second H1 cannot duplicate it.
              h1: ({ children, node }) => {
                const isTitle =
                  titleLine > 0 && node?.position?.start.line === titleLine;
                return (
                  <>
                    <h1>{children}</h1>
                    {isTitle && <ArticleByline date={entry.meta.date} updatedAt={entry.meta.updatedAt} />}
                  </>
                );
              },
              h2: ({ children, node, ...rest }) => {
                const line = node?.position?.start.line;
                const id = line ? sectionIdByLine.get(line) : undefined;
                // Only article sections gain ids and copy links; renderer
                // headings (e.g. the footnotes label) pass through untouched
                // so their ids and classes survive (refs describe them).
                if (!id) {
                  return <h2 {...rest}>{children}</h2>;
                }
                return (
                  <>
                    {line === inlineSubscribeLine && <SubscribeSection variant="inline" />}
                    <h2 id={id}>
                      {children}
                      <SectionCopyLink id={id} />
                    </h2>
                  </>
                );
              },
              blockquote: ({ children }) => {
                // Updates 1.1 Phase B (B2/D-7): the merged key-number callout
                // is a blockquote opening "The number:" — style it, pass all
                // other blockquotes through untouched.
                const isCallout = textOf(children).trimStart().startsWith('The number:');
                return isCallout
                  ? <blockquote className="ot-callout">{children}</blockquote>
                  : <blockquote>{children}</blockquote>;
              },
              img: ({ src, alt }) => {
                const dims = src ? ARTICLE_IMAGE_DIMS[src] : undefined;
                return (
                  <img
                    src={src ?? ''}
                    alt={alt ?? ''}
                    fetchPriority={src === leadImageSrc ? 'high' : undefined}
                    loading={src === leadImageSrc ? undefined : 'lazy'}
                    width={dims?.width}
                    height={dims?.height}
                  />
                );
              },
            }}
          >
            {content}
          </ReactMarkdown>
        </article>
        <EarlierCoverage events={entry.meta.coverageHistory ?? []} />
        <KeepReading entry={entry} isDarkMode={isDarkMode} />
        <AuthorCard />
        <SubscribeSection />
      </div>
    </div>
  );
};

export const ArticleNotFound = () => {
  return (
    <div className="max-w-3xl mx-auto px-8 py-24 text-center">
      <h2 className="text-4xl font-black tracking-tight uppercase italic text-orange-500 dark:text-orange-400 mb-6">
        Article not found
      </h2>
      <p className="text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
        The article you are looking for does not exist or has moved.
      </p>
      <Link to="/" className="btn-brutalist mt-8">
        Back to Posts
      </Link>
    </div>
  );
};
