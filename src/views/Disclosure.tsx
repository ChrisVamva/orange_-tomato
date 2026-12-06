import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import disclosureContent from '../content/disclosure.md?raw';

/**
 * Reader disclosure page at /about/disclosure. Publishes the vault
 * Reader-Facing Disclosure draft body verbatim (frontmatter and vault
 * audit notes excluded — metadata and internal notes, never page copy).
 * Rendered with the house long-form markdown shell, no byline.
 */
export const Disclosure = () => {
  return (
    <div className="article-page">
      <div className="article-shell">
        <article className="article-prose">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{disclosureContent}</ReactMarkdown>
        </article>
      </div>
    </div>
  );
};
