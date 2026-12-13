import type { ReactNode } from "react";
import { slugify } from "./utils";

/**
 * A small, safe Markdown renderer for articles, CMS blog posts and legal pages.
 * It produces React elements directly (no HTML strings), so content can never
 * inject markup or scripts. Supported: ## / ### / #### headings, paragraphs,
 * bullet and numbered lists, > quotes, tables, ``` code blocks, ---, and
 * inline **bold**, *italic*, `code` and [links](https://…).
 * [[REVIEW: …]] marks text that needs owner or legal review; those notes are
 * rendered only when `showReviewNotes` is true.
 */

export interface Heading {
  id: string;
  text: string;
  level: 2 | 3 | 4;
}

const SAFE_HREF = /^(https?:\/\/|mailto:|tel:|\/(?!\/)|#)/i;
const INLINE = /(\*\*[^*]+?\*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\)|(?<![*\w])\*(?!\s)[^*]+?(?<!\s)\*(?!\*)|(?<![\w])_(?!\s)[^_]+?(?<!\s)_(?![\w]))/g;

function inline(text: string, keyPrefix: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let index = 0;
  for (const match of text.matchAll(INLINE)) {
    const token = match[0];
    const start = match.index ?? 0;
    if (start > last) out.push(text.slice(last, start));
    const key = `${keyPrefix}-${index++}`;
    if (token.startsWith("**")) {
      out.push(<strong key={key}>{inline(token.slice(2, -2), key)}</strong>);
    } else if (token.startsWith("`")) {
      out.push(<code key={key}>{token.slice(1, -1)}</code>);
    } else if (token.startsWith("[")) {
      const m = token.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
      const label = m?.[1] ?? token;
      const href = m?.[2] ?? "";
      if (SAFE_HREF.test(href)) {
        const external = /^https?:\/\//i.test(href);
        out.push(
          <a key={key} href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
            {inline(label, key)}
          </a>,
        );
      } else {
        out.push(label);
      }
    } else {
      out.push(<em key={key}>{inline(token.slice(1, -1), key)}</em>);
    }
    last = start + token.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

function splitRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

export function renderMarkdown(
  source: string,
  options: { showReviewNotes?: boolean; idPrefix?: string } = {},
): { content: ReactNode[]; headings: Heading[] } {
  const lines = source.replace(/\r\n?/g, "\n").split("\n");
  const content: ReactNode[] = [];
  const headings: Heading[] = [];
  const usedIds = new Set<string>();
  let i = 0;
  let key = 0;
  const k = () => `md-${key++}`;

  const uniqueId = (text: string) => {
    const base = `${options.idPrefix ?? ""}${slugify(text) || "section"}`;
    let id = base;
    let n = 2;
    while (usedIds.has(id)) id = `${base}-${n++}`;
    usedIds.add(id);
    return id;
  };

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Review notes: [[REVIEW: text]] possibly spanning lines
    if (trimmed.startsWith("[[REVIEW:")) {
      let text = trimmed;
      while (!text.includes("]]") && i + 1 < lines.length) {
        i++;
        text += ` ${lines[i].trim()}`;
      }
      i++;
      if (options.showReviewNotes) {
        const body = text.replace(/^\[\[REVIEW:\s*/, "").replace(/\]\]\s*$/, "");
        content.push(
          <aside key={k()} className="review-note" role="note">
            <strong>Review before publishing:</strong> {inline(body, `rv${key}`)}
          </aside>,
        );
      }
      continue;
    }

    // Fenced code
    if (trimmed.startsWith("```")) {
      const code: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        code.push(lines[i]);
        i++;
      }
      i++;
      content.push(
        <pre key={k()}>
          <code>{code.join("\n")}</code>
        </pre>,
      );
      continue;
    }

    // Headings
    const heading = trimmed.match(/^(#{2,4})\s+(.+)$/);
    if (heading) {
      const level = heading[1].length as 2 | 3 | 4;
      const text = heading[2].replace(/\s+#+$/, "");
      const id = uniqueId(text);
      headings.push({ id, text, level });
      const Tag = `h${level}` as "h2" | "h3" | "h4";
      content.push(
        <Tag key={k()} id={id}>
          {inline(text, id)}
        </Tag>,
      );
      i++;
      continue;
    }

    // Horizontal rule
    if (/^-{3,}$/.test(trimmed)) {
      content.push(<hr key={k()} />);
      i++;
      continue;
    }

    // Table
    if (trimmed.startsWith("|") && i + 1 < lines.length && /^\|?\s*:?-{3,}/.test(lines[i + 1].trim())) {
      const header = splitRow(trimmed);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        rows.push(splitRow(lines[i]));
        i++;
      }
      const tk = k();
      content.push(
        <div key={tk} className="table-wrap">
          <table>
            <thead>
              <tr>
                {header.map((cell, c) => (
                  <th key={c} scope="col">
                    {inline(cell, `${tk}h${c}`)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, r) => (
                <tr key={r}>
                  {row.map((cell, c) => (
                    <td key={c}>{inline(cell, `${tk}r${r}c${c}`)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }

    // Blockquote
    if (trimmed.startsWith(">")) {
      const quote: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        quote.push(lines[i].trim().replace(/^>\s?/, ""));
        i++;
      }
      const qk = k();
      content.push(<blockquote key={qk}>{inline(quote.join(" "), qk)}</blockquote>);
      continue;
    }

    // Lists
    const bullet = /^[-*]\s+/;
    const numbered = /^\d+[.)]\s+/;
    if (bullet.test(trimmed) || numbered.test(trimmed)) {
      const ordered = numbered.test(trimmed);
      const pattern = ordered ? numbered : bullet;
      const items: string[] = [];
      while (i < lines.length) {
        const current = lines[i].trim();
        if (pattern.test(current)) {
          items.push(current.replace(pattern, ""));
          i++;
        } else if (current && !bullet.test(current) && !numbered.test(current) && /^\s{2,}/.test(lines[i]) && items.length) {
          items[items.length - 1] += ` ${current}`;
          i++;
        } else {
          break;
        }
      }
      const lk = k();
      const children = items.map((item, n) => <li key={n}>{inline(item, `${lk}-${n}`)}</li>);
      content.push(ordered ? <ol key={lk}>{children}</ol> : <ul key={lk}>{children}</ul>);
      continue;
    }

    // Paragraph
    const para: string[] = [];
    while (i < lines.length) {
      const current = lines[i].trim();
      if (
        !current ||
        /^(#{2,4})\s/.test(current) ||
        current.startsWith("```") ||
        current.startsWith(">") ||
        current.startsWith("[[REVIEW:") ||
        /^[-*]\s+/.test(current) ||
        /^\d+[.)]\s+/.test(current) ||
        (current.startsWith("|") && i + 1 < lines.length && /^\|?\s*:?-{3,}/.test(lines[i + 1].trim())) ||
        /^-{3,}$/.test(current)
      ) {
        break;
      }
      para.push(current);
      i++;
    }
    const pk = k();
    content.push(<p key={pk}>{inline(para.join(" "), pk)}</p>);
  }

  return { content, headings };
}

/** Replace {{placeholders}} with values (used by legal pages). Unknown keys are left visible for review. */
export function fillTemplate(source: string, values: Record<string, string>): string {
  return source.replace(/\{\{(\w+)\}\}/g, (match, name: string) => (name in values ? values[name] : match));
}

/** Plain-text version for reading-time estimates and meta descriptions. */
export function markdownToText(source: string): string {
  return source
    .replace(/\[\[REVIEW:[\s\S]*?\]\]/g, "")
    .replace(/```[\s\S]*?```/g, "")
    .replace(/[#>*_`|]/g, " ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}
