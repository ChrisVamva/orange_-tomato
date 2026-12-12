import { Link } from 'react-router-dom';
import { SubscribeSection } from '../components/SubscribeSection';
import { getArticle } from '../content/articles';
import {
  START_HERE_LEAD_MAGNET_HEADING,
  START_HERE_LEAD_MAGNET_BODY,
} from '../content/start-here';

/**
 * Subscribe landing page (/subscribe) — the single off-site conversion target
 * linked from the footer. Cadence-neutral copy only: no schedule,
 * subscriber-count, or open-rate claim. The form is the same band-variant
 * SubscribeSection the homepage uses (same Kit endpoint); sample pieces are
 * rendered from the article manifest via getArticle(), never hardcoded titles.
 *
 * Dark mode follows the About page pattern: hand-written `.dark` rules on
 * `.subscribe-*` classes in index.css, keyed to the html.dark toggle
 * (Tailwind `dark:` now follows that toggle via `@custom-variant`).
 *
 * The checklist offer line above the form reuses only the approved §4
 * heading + body wording (no new copy invented); the PDF is delivered by
 * Kit on confirmation-link click — proven end-to-end 2026-12-11 before this line rendered.
 */

const SAMPLE_SLUGS = [
  'deepseek-deepinfer-open-source',
  'cross-tenant-kv-cache-isolation',
  'harness-tax-audit',
] as const;

const SAMPLE_PIECES = SAMPLE_SLUGS.flatMap((slug) => {
  const entry = getArticle(slug);
  if (!entry) return [];
  return [
    {
      slug,
      title: entry.meta.title.replace(' | Orange Tomato', ''),
      excerpt: entry.meta.excerpt,
    },
  ];
});

export const Subscribe = () => {
  return (
    <div className="subscribe-page max-w-3xl mx-auto px-6 sm:px-8 py-16">
      <h1 className="text-4xl sm:text-5xl font-black tracking-tight uppercase italic mb-10">
        Subscribe
      </h1>

      <p>
        Orange Tomato publishes finished, evidence-grounded deep-dives on AI and
        agent systems. Every number is traceable to its source map, and what
        can&rsquo;t be verified is said so. New deep dives come to you by email.
      </p>

      <p>
        <Link to="/start-here/" className="subscribe-sample-link">
          {START_HERE_LEAD_MAGNET_HEADING}
        </Link>
        &ensp;&mdash;&ensp;{START_HERE_LEAD_MAGNET_BODY}
      </p>

      {/* The one subscribe form on this page: the default band variant,
          restyled in-column by the `.subscribe-page .subscribe-band` rules. */}
      <SubscribeSection />

      <h2 className="subscribe-section-heading">Sample pieces</h2>

      <ul className="subscribe-sample-list">
        {SAMPLE_PIECES.map(({ slug, title, excerpt }) => (
          <li key={slug}>
            <Link to={`/articles/${slug}/`} className="subscribe-sample-link">
              {title}
            </Link>
            <span className="subscribe-sample-desc">
              &thinsp;&mdash;&thinsp;{excerpt}
            </span>
          </li>
        ))}
      </ul>

      <p>
        <Link to="/archive/" className="subscribe-sample-link">
          Browse the archive
        </Link>
      </p>
    </div>
  );
};
