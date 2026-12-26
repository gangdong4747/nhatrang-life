import Link from 'next/link';
import type { ReactNode } from 'react';

function renderInlineFormatting(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const regex = /<a\s+href="([^"]+)">([^<]+)<\/a>|\*\*([^*]+)\*\*/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    if (match[1] !== undefined) {
      const href = match[1];
      const label = match[2];
      if (href.startsWith('/')) {
        parts.push(
          <Link key={`lnk-${key++}`} href={href} prefetch={false}>
            {label}
          </Link>
        );
      } else {
        parts.push(
          <a key={`ext-${key++}`} href={href} target="_blank" rel="noopener noreferrer">
            {label}
          </a>
        );
      }
    } else if (match[3] !== undefined) {
      parts.push(<strong key={`b-${key++}`}>{match[3]}</strong>);
    }
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts;
}

function parseTable(block: string) {
  const lines = block
    .split('\n')
    .map(l => l.trim())
    .filter(Boolean);
  if (lines.length < 3 || !lines[0].startsWith('|') || !lines[1].includes('---')) {
    return null;
  }
  const splitRow = (line: string) =>
    line
      .replace(/^\|/, '')
      .replace(/\|$/, '')
      .split('|')
      .map(cell => cell.trim());

  const headers = splitRow(lines[0]);
  const rows = lines.slice(2).map(splitRow);
  return { headers, rows };
}

export function RichSection({ content }: { content: string }) {
  const blocks = content
    .split(/\n\n+/)
    .map(b => b.trim())
    .filter(Boolean);

  return (
    <div className="rich-content">
      {blocks.map((block, idx) => {
        const table = parseTable(block);
        if (table) {
          const isWide = table.headers.length >= 3;
          return (
            <div className="table-scroll" key={idx} role="region" aria-label="비교표">
              <table className={`article-data-table ${isWide ? 'table-responsive-cards' : 'table-compact'}`}>
                <thead>
                  <tr>
                    {table.headers.map((h, i) => (
                      <th key={i} scope="col">
                        {renderInlineFormatting(h)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {table.rows.map((row, ri) => (
                    <tr key={ri}>
                      {row.map((cell, ci) => (
                        <td
                          key={ci}
                          data-label={table.headers[ci] || ''}
                          className={ci === 0 ? 'cell-primary' : undefined}
                        >
                          {renderInlineFormatting(cell)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }

        const lines = block
          .split('\n')
          .map(l => l.trim())
          .filter(Boolean);

        if (lines.every(l => l.startsWith('·') || l.startsWith('•') || l.startsWith('- '))) {
          return (
            <ul className="rich-list" key={idx}>
              {lines.map((line, li) => (
                <li key={li}>{renderInlineFormatting(line.replace(/^[·•-]\s*/, ''))}</li>
              ))}
            </ul>
          );
        }

        if (lines.length === 1 && /^\[.+\]$/.test(lines[0])) {
          return (
            <h3 className="rich-subhead" key={idx}>
              {lines[0].replace(/^\[|\]$/g, '')}
            </h3>
          );
        }

        return (
          <p key={idx}>
            {lines.map((line, li) => (
              <span key={li}>
                {li > 0 ? <br /> : null}
                {renderInlineFormatting(line)}
              </span>
            ))}
          </p>
        );
      })}
    </div>
  );
}
