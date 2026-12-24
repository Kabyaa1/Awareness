import { useState } from 'react';
import type { ArticleContentBlock } from '../../types/content';
import { isValidImageSrc } from '../../utils/content';
import { NepalMark } from '../ui/NepalMark';

/** Safely renders structured image blocks with lazy loading and fallback presentation. */
function ArticleFigure({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption?: string;
}) {
  const [failed, setFailed] = useState(false);
  const safe = isValidImageSrc(src);

  return (
    <figure className="my-8">
      <div className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-[var(--radius-md)] border border-border-subtle bg-canvas">
        {safe && !failed ? (
          <img
            src={src}
            alt={alt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <NepalMark className="h-10 w-10" />
        )}
      </div>
      {caption ? (
        <figcaption className="mt-2.5 text-xs leading-relaxed text-ink-muted">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

/** Declaratively renders structured article content blocks with zero raw HTML injection. */
export function ArticleContentRenderer({
  blocks,
}: {
  blocks: readonly ArticleContentBlock[];
}) {
  return (
    <div className="flex flex-col gap-5 text-base leading-[var(--leading-relaxed)] text-ink-secondary">
      {blocks.map((block, index) => {
        if (block.type === 'heading') {
          if (block.level === 2) {
            return (
              <h2
                key={`heading-${index}`}
                className="mt-4 font-display text-display-md font-semibold text-ink-primary"
              >
                {block.text}
              </h2>
            );
          }
          return (
            <h3
              key={`heading-${index}`}
              className="mt-3 font-display text-xl font-semibold text-ink-primary"
            >
              {block.text}
            </h3>
          );
        }

        if (block.type === 'paragraph') {
          return (
            <p key={`p-${index}`} className="max-w-[var(--layout-prose-width)]">
              {block.text}
            </p>
          );
        }

        if (block.type === 'quote') {
          return (
            <blockquote
              key={`quote-${index}`}
              className="my-4 border-y border-border-default py-6 text-lg font-display italic leading-relaxed text-ink-primary"
            >
              <p>{block.text}</p>
              {block.attribution ? (
                <footer className="mt-2 font-sans text-xs not-italic font-medium text-ink-muted">
                  — {block.attribution}
                </footer>
              ) : null}
            </blockquote>
          );
        }

        if (block.type === 'list') {
          if (block.ordered) {
            return (
              <ol
                key={`list-${index}`}
                className="ml-5 list-decimal space-y-2 max-w-[var(--layout-prose-width)] marker:font-semibold marker:text-civic-blue"
              >
                {block.items.map((item, itemIdx) => (
                  <li key={`item-${itemIdx}`}>{item}</li>
                ))}
              </ol>
            );
          }
          return (
            <ul
              key={`list-${index}`}
              className="ml-5 list-disc space-y-2 max-w-[var(--layout-prose-width)] marker:text-crimson"
            >
              {block.items.map((item, itemIdx) => (
                <li key={`item-${itemIdx}`}>{item}</li>
              ))}
            </ul>
          );
        }

        if (block.type === 'image') {
          return (
            <ArticleFigure
              key={`img-${index}`}
              src={block.src}
              alt={block.alt}
              caption={block.caption}
            />
          );
        }

        return null;
      })}
    </div>
  );
}
