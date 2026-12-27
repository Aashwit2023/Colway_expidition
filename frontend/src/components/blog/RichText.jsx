import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Safe inline parser for editorial text supporting:
 * - Internal & external links: [Anchor Text](/trekking/slug) or [Source](https://...)
 * - Bold: **strong text**
 * - Italic: *italic text*
 * Zero dangerouslySetInnerHTML; 100% SPA-friendly via React Router <Link>.
 */
export default function RichText({ text, className = '' }) {
  if (!text || typeof text !== 'string') return null;

  const tokenRegex = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|\*[^*]+\*)/g;
  const parts = text.split(tokenRegex).filter(Boolean);

  return (
    <span className={className}>
      {parts.map((part, idx) => {
        // Markdown link [label](href)
        const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (linkMatch) {
          const [, label, href] = linkMatch;
          const isInternal = href.startsWith('/');
          if (isInternal) {
            return (
              <Link
                key={idx}
                to={href}
                className="font-semibold text-[#1a365d] underline decoration-[#ff7a18]/60 decoration-2 underline-offset-3 hover:text-[#ff7a18] hover:decoration-[#ff7a18] transition-colors"
              >
                {label}
              </Link>
            );
          }
          return (
            <a
              key={idx}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#1a365d] underline decoration-gray-400 underline-offset-3 hover:text-[#ff7a18] transition-colors"
            >
              {label}
            </a>
          );
        }

        // Bold **text**
        if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
          return (
            <strong key={idx} className="font-bold text-[#11110f]">
              {part.slice(2, -2)}
            </strong>
          );
        }

        // Italic *text*
        if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
          return (
            <em key={idx} className="italic text-gray-800">
              {part.slice(1, -1)}
            </em>
          );
        }

        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </span>
  );
}
