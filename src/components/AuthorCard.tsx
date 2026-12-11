import { Link } from 'react-router-dom';
import { AUTHOR_BIO, AUTHOR_NAME } from '../content/articles';
import { AUTHOR_AVATAR_URL } from './ArticleByline';

/**
 * Author card at the end of every article, between Keep Reading and the
 * subscribe band: avatar + name (linking to About) + the approved bio line
 * (`AUTHOR_BIO`, the same string that feeds the About meta description) +
 * the independence link to the disclosure page and the canonical X handle.
 *
 * Styling lives in index.css (`.author-card…`) with hand-written `.dark`
 * rules, mirroring `.article-byline`; Tailwind `dark:` now follows the
 * html.dark toggle via `@custom-variant`, but this block stays CSS-side.
 */
export const AuthorCard = () => {
  return (
    <section aria-label="About the author" className="author-card">
      <img
        className="author-card-avatar"
        src={AUTHOR_AVATAR_URL}
        alt=""
        loading="lazy"
        width={64}
        height={64}
      />
      <div className="author-card-body">
        <Link
          to="/about/"
          className="author-card-name hover:underline focus-visible:outline-3 focus-visible:outline-orange-500 focus-visible:outline-offset-4"
        >
          {AUTHOR_NAME}
        </Link>
        <p className="author-card-bio">{AUTHOR_BIO}</p>
        <p className="author-card-meta">
          The independence rule is simple:{' '}
          <Link
            to="/about/disclosure/"
            className="author-card-link hover:underline focus-visible:outline-3 focus-visible:outline-orange-500 focus-visible:outline-offset-2"
          >
            Money cannot buy a verdict
          </Link>
          . Find me on X:{' '}
          <a
            href="https://x.com/infosted"
            target="_blank"
            rel="me noopener"
            className="author-card-link hover:underline focus-visible:outline-3 focus-visible:outline-orange-500 focus-visible:outline-offset-2"
          >
            @infosted
          </a>
          .
        </p>
      </div>
    </section>
  );
};
