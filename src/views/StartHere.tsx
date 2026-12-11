import { Link } from 'react-router-dom';
import { SubscribeSection } from '../components/SubscribeSection';
import {
  START_HERE_H1,
  START_HERE_INTRO,
  START_HERE_METHOD_HEADING,
  START_HERE_METHOD_PARAGRAPHS,
  START_HERE_LEAD_MAGNET_HEADING,
  START_HERE_LEAD_MAGNET_BODY,
  START_HERE_HUBS,
} from '../content/start-here';

/**
 * Start here hub (/start-here) — evergreen entry point grouping the five
 * topic hubs by the question each answers, with the method in reader terms.
 *
 * Layout per Chris ruling: block headings render as text only; the single
 * band form's own label is the only subscribe label on the page. The §4
 * lead-magnet block renders heading + body only above the form (the band
 * label satisfies the held prompt; no duplicated prompt text), delivery
 * proven end-to-end via Kit confirmation download before rendering. No
 * closing prompt text, and no spoke counts.
 *
 * Typography and dark mode reuse the About page pattern (`.about-page`
 * hand-written `.dark` rules in index.css, not Tailwind `dark:`), with
 * `start-here-page` as a page hook.
 */
export const StartHere = () => {
  return (
    <div className="about-page start-here-page max-w-3xl mx-auto px-6 sm:px-8 py-16">
      <h1 className="about-title text-4xl sm:text-5xl font-black tracking-tight uppercase italic mb-10">
        {START_HERE_H1}
      </h1>

      <p>{START_HERE_INTRO}</p>

      <h2 className="about-section-heading">{START_HERE_METHOD_HEADING}</h2>

      {START_HERE_METHOD_PARAGRAPHS.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}

      <p>
        <Link to="/method/" className="about-start-here-link">
          Method
        </Link>
      </p>

      <ul className="about-start-here">
        {START_HERE_HUBS.map(({ slug, title, promise }) => (
          <li key={slug}>
            <Link to={`/topics/${slug}/`} className="about-start-here-link">
              {title}
            </Link>
            <p>{promise}</p>
          </li>
        ))}
      </ul>

      <h2 className="about-section-heading">{START_HERE_LEAD_MAGNET_HEADING}</h2>

      <p>{START_HERE_LEAD_MAGNET_BODY}</p>

      {/* Exactly one subscribe form on this page: the default band variant,
          restyled in-column by the `.about-page .subscribe-band` rules. */}
      <SubscribeSection />
    </div>
  );
};
