import { Link, useParams } from 'react-router-dom';
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import ReactMarkdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { ARTICLE_LEAD_ALT, ARTICLE_LEAD_DARK, getArticle } from '../content/articles';
import { getArticleSections, getInlineSubscribeSourceLine, shouldShowReadingProgress } from '../content/articleSections';
import { ARTICLE_IMAGE_DIMS, ARTICLE_SIZES, responsiveSrcset } from '../content/imageDimensions';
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

// Markdown overrides are stable module-level components reading per-article
// values from context (never inline closures): inline component types get a
// new identity on every render, which would remount the tree on each
// footnote toggle and drop keyboard focus from the ref button.
interface ArticleMarkdownContextValue {
  titleLine: number;
  bylineDate: string;
  bylineUpdatedAt?: string;
  sectionIdByLine: Map<number, string>;
  inlineSubscribeLine: number | null;
  leadImageSrc: string | null;
  isDarkMode: boolean;
  activeFootnoteId: string | null;
  onToggleFootnote: (targetId: string) => void;
  onCollapseFootnote: (refId: string) => void;
}

const ArticleMarkdownContext = createContext<ArticleMarkdownContextValue | null>(null);

const MdH1: Components['h1'] = ({ children, node }) => {
  const ctx = useContext(ArticleMarkdownContext);
  // The byline sits under the article title only — the H1 on the title's
  // source line — so a future second H1 cannot duplicate it.
  const isTitle = ctx !== null && ctx.titleLine > 0 && node?.position?.start.line === ctx.titleLine;
  return (
    <>
      <h1>{children}</h1>
      {isTitle && ctx && <ArticleByline date={ctx.bylineDate} updatedAt={ctx.bylineUpdatedAt} />}
    </>
  );
};

const MdH2: Components['h2'] = ({ children, node, ...rest }) => {
  const ctx = useContext(ArticleMarkdownContext);
  const line = node?.position?.start.line;
  const id = line && ctx ? ctx.sectionIdByLine.get(line) : undefined;
  // Only article sections gain ids and copy links; renderer headings (e.g.
  // the footnotes label) pass through untouched so their ids and classes
  // survive (refs describe them).
  if (!id) {
    return <h2 {...rest}>{children}</h2>;
  }
  return (
    <>
      {line === ctx?.inlineSubscribeLine && <SubscribeSection variant="inline" />}
      <h2 id={id}>
        {children}
        <SectionCopyLink id={id} />
      </h2>
    </>
  );
};

const MdBlockquote: Components['blockquote'] = ({ children }) => {
  // Updates 1.1 Phase B (B2/D-7): the merged key-number callout is a
  // blockquote opening "The number:" — style it, pass others through.
  const isCallout = textOf(children).trimStart().startsWith('The number:');
  return isCallout
    ? <blockquote className="ot-callout">{children}</blockquote>
    : <blockquote>{children}</blockquote>;
};

// C5 footnote expanders (D-5): remark-gfm renders refs as
// <a data-footnote-ref href="#user-content-fn-<id>"> and backrefs as
// <a data-footnote-backref href="#user-content-fnref-<id>">. Refs/backrefs
// become native buttons; ids byte-preserved (target = aria-controls, ref
// id kept, backref carries data-backref-for) so deep links and the
// verifier stay valid.
const MdA: Components['a'] = ({ children, href, id, node: _node, ...rest }) => {
  void _node;
  const ctx = useContext(ArticleMarkdownContext);
  const dataProps = rest as unknown as Record<string, unknown>;
  const targetId =
    typeof href === 'string' && href.startsWith('#') ? href.slice(1) : undefined;
  if ('data-footnote-ref' in dataProps && targetId) {
    const isExpanded = ctx?.activeFootnoteId === targetId;
    return (
      <button
        type="button"
        className="footnote-ref"
        id={id}
        data-footnote-ref="true"
        aria-describedby="footnote-label"
        aria-expanded={isExpanded}
        aria-controls={targetId}
        onClick={() => ctx?.onToggleFootnote(targetId)}
      >
        {children}
      </button>
    );
  }
  if ('data-footnote-backref' in dataProps && targetId) {
    const ariaLabel =
      typeof dataProps['aria-label'] === 'string' ? dataProps['aria-label'] : undefined;
    return (
      <button
        type="button"
        className="footnote-backref"
        data-footnote-backref=""
        data-backref-for={targetId}
        aria-label={ariaLabel}
        onClick={() => ctx?.onCollapseFootnote(targetId)}
      >
        {children}
      </button>
    );
  }
  return (
    <a href={href} id={id} {...rest}>
      {children}
    </a>
  );
};

const MdLi: Components['li'] = ({ children, id, node: _node, ...rest }) => {
  void _node;
  const ctx = useContext(ArticleMarkdownContext);
  // Endnote panels only: renderer ids look like user-content-fn-<note>
  // (refs are fnref-*, never li ids). Collapsed notes keep their text in
  // the DOM (hidden), never unrendered.
  const isFootnote =
    typeof id === 'string' && /-fn-[^-]+$/.test(id) && !id.includes('fnref');
  if (isFootnote) {
    return (
      <li id={id} data-footnote="" hidden={ctx?.activeFootnoteId !== id}>
        {children}
      </li>
    );
  }
  return (
    <li id={id} {...rest}>
      {children}
    </li>
  );
};

const MdImg: Components['img'] = ({ src, alt }) => {
  const ctx = useContext(ArticleMarkdownContext);
  const originalSrc = typeof src === 'string' ? src : undefined;
  // Theme D: select the registered dark lead only when the existing Article
  // prop is dark and the dark entry exists; otherwise keep the Markdown src.
  const darkSrc = ctx?.isDarkMode && originalSrc ? ARTICLE_LEAD_DARK[originalSrc] : undefined;
  const selectedSrc = darkSrc ?? originalSrc;
  const dims = selectedSrc ? ARTICLE_IMAGE_DIMS[selectedSrc] : undefined;
  const srcset = selectedSrc && dims ? responsiveSrcset(selectedSrc, dims.width, [480, 800]) : undefined;
  // Both the original Markdown lead and its selected dark variant count as the
  // single LCP candidate in either theme; a missing dark entry falls back to
  // the original light src without losing priority or eager loading.
  const darkLeadSrc = ctx?.leadImageSrc ? ARTICLE_LEAD_DARK[ctx.leadImageSrc] : undefined;
  const isLead = originalSrc === ctx?.leadImageSrc || (darkLeadSrc !== undefined && selectedSrc === darkLeadSrc);
  const selectedAlt = selectedSrc ? ARTICLE_LEAD_ALT[selectedSrc] ?? alt : alt;
  return (
    <img
      src={selectedSrc ?? ''}
      alt={selectedAlt ?? ''}
      fetchPriority={isLead ? 'high' : undefined}
      loading={isLead ? undefined : 'lazy'}
      width={dims?.width}
      height={dims?.height}
      srcSet={srcset}
      sizes={srcset ? ARTICLE_SIZES : undefined}
    />
  );
};

const ARTICLE_COMPONENTS: Components = {
  h1: MdH1,
  h2: MdH2,
  blockquote: MdBlockquote,
  a: MdA,
  li: MdLi,
  img: MdImg,
};

export const Article = ({ isDarkMode }: ArticleProps) => {
  const { slug } = useParams<{ slug?: string }>();
  // C5 footnote expanders (D-5): id of the one expanded endnote, or null.
  // Declared before the not-found early return so hook order is stable;
  // null is also the prerender state, so server and client agree.
  const [activeFootnoteId, setActiveFootnoteId] = useState<string | null>(null);

  const [prevSlug, setPrevSlug] = useState(slug);
  if (prevSlug !== slug) {
    setPrevSlug(slug);
    setActiveFootnoteId(null);
  }

  useEffect(() => {
    if (!activeFootnoteId) return;
    const el = document.getElementById(activeFootnoteId);
    el?.scrollIntoView();
  }, [activeFootnoteId]);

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

  const markdownContext: ArticleMarkdownContextValue = {
    titleLine,
    bylineDate: entry.meta.date,
    bylineUpdatedAt: entry.meta.updatedAt,
    sectionIdByLine,
    inlineSubscribeLine,
    leadImageSrc,
    isDarkMode,
    activeFootnoteId,
    onToggleFootnote: (targetId) =>
      setActiveFootnoteId((prev) => (prev === targetId ? null : targetId)),
    onCollapseFootnote: (refId) => {
      setActiveFootnoteId(null);
      document.getElementById(refId)?.focus();
    },
  };

  return (
    <div className={`article-page ${isDarkMode ? 'article-page-dark' : ''}`}>
      <div className="article-shell">
        <ArticleReadingNav
          sections={sections}
          isDarkMode={isDarkMode}
          showProgress={shouldShowReadingProgress(entry.readTimeMinutes)}
        />
        <article className="article-prose" id="article-body">
          <ArticleMarkdownContext.Provider value={markdownContext}>
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              rehypePlugins={[rehypeTableStyle, rehypeDiagramStyle]}
              components={ARTICLE_COMPONENTS}
            >
              {content}
            </ReactMarkdown>
          </ArticleMarkdownContext.Provider>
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
