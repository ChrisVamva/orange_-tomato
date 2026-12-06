import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import methodContent from '../content/method.md?raw';

/**
 * Method page — top-level section at /method (method + corrections).
 * Reader-facing copy approved by Chris 2026-12-06; the file
 * src/content/method.md is the byte-exact published body. Rendered with
 * the house long-form markdown shell, like articles but with no byline.
 */
export const Method = () => {
  return (
    <div className="article-page">
      <div className="article-shell">
        <article className="article-prose">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{methodContent}</ReactMarkdown>
        </article>
      </div>
    </div>
  );
};
