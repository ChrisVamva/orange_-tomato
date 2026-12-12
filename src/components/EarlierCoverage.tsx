import { formatDate, getArticle, type CoverageEvent } from '../content/articles';

interface EarlierCoverageProps {
  /** Ordered oldest-first by date; same-day events keep source order. */
  events: CoverageEvent[];
}

/**
 * The "Earlier coverage" timeline — dated public updates, corrections, and
 * earlier related coverage for one article. Renders nothing for an empty
 * list, so articles with no recorded history show no block at all. Display
 * order is oldest-first (stable for same-day events); links are canonical
 * root-relative article routes, matching the in-body link convention.
 */
export const EarlierCoverage = ({ events }: EarlierCoverageProps) => {
  if (events.length === 0) return null;
  const ordered = [...events].sort((a, b) => {
    if (a.date < b.date) return -1;
    if (a.date > b.date) return 1;
    return 0;
  });

  return (
    <section aria-label="Earlier coverage" className="earlier-coverage">
      <h2 className="earlier-coverage-title">Earlier coverage</h2>
      <ol>
        {ordered.map((event, index) => {
          const slug = event.href?.match(/^\/articles\/([^/]+)\/?$/)?.[1];
          const isEssay = slug !== undefined && getArticle(slug)?.meta.kind === 'essay';
          return (
            <li key={`${event.date}-${event.label}-${index}`}>
              <time dateTime={event.date}>{formatDate(event.date)}</time>
              <span aria-hidden="true"> — </span>
              {event.href ? <a href={event.href}>{event.label}</a> : <span>{event.label}</span>}
              {isEssay ? ' · Essay' : ''}
            </li>
          );
        })}
      </ol>
    </section>
  );
};
