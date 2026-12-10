"use client";

import type { ReactNode } from "react";

function inline(text: string): ReactNode[] {
  const pattern = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  return text.split(pattern).filter(Boolean).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={index}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("*") && part.endsWith("*")) return <em key={index}>{part.slice(1, -1)}</em>;
    if (part.startsWith("`") && part.endsWith("`")) return <code key={index}>{part.slice(1, -1)}</code>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const safe = /^(https:\/\/|mailto:)/i.test(link[2]);
      return safe ? <a key={index} href={link[2]} target="_blank" rel="noreferrer">{link[1]}</a> : <span key={index}>{link[1]}</span>;
    }
    return part;
  });
}

export function LessonMarkdown({ markdown }: { markdown: string }) {
  const lines = markdown.split("\n");
  const blocks: ReactNode[] = [];
  let paragraph: string[] = [];
  let list: string[] = [];
  let ordered = false;
  let code: string[] = [];
  let inCode = false;

  const flushParagraph = () => {
    if (paragraph.length) { blocks.push(<p key={blocks.length}>{inline(paragraph.join(" "))}</p>); paragraph = []; }
  };
  const flushList = () => {
    if (list.length) {
      const items = list;
      blocks.push(ordered
        ? <ol key={blocks.length}>{items.map((item, i) => <li key={i}>{inline(item)}</li>)}</ol>
        : <ul key={blocks.length}>{items.map((item, i) => <li key={i}>{inline(item)}</li>)}</ul>);
      list = [];
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.trim().startsWith("```")) {
      flushParagraph(); flushList();
      if (inCode) { blocks.push(<pre key={blocks.length}><code>{code.join("\n")}</code></pre>); code = []; inCode = false; }
      else inCode = true;
      continue;
    }
    if (inCode) { code.push(line); continue; }
    if (!line.trim()) { flushParagraph(); flushList(); continue; }
    const tableLine = line.trim().startsWith("|");
    if (tableLine) {
      flushParagraph(); flushList();
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        const cells = lines[i].trim().replace(/^\||\|$/g, "").split("|").map(cell => cell.trim());
        if (!cells.every(cell => /^:?-{3,}:?$/.test(cell))) rows.push(cells);
        i++;
      }
      i--;
      if (rows.length) blocks.push(<div className="lesson-table-wrap" key={blocks.length}><table><thead><tr>{rows[0].map((cell,j)=><th key={j}>{inline(cell)}</th>)}</tr></thead><tbody>{rows.slice(1).map((row,j)=><tr key={j}>{row.map((cell,k)=><td key={k}>{inline(cell)}</td>)}</tr>)}</tbody></table></div>);
      continue;
    }
    const heading = line.match(/^(#{1,4})\s+(.+)$/);
    if (heading) {
      flushParagraph(); flushList();
      const level = heading[1].length;
      const content = inline(heading[2]);
      if (level === 1) blocks.push(<h3 key={blocks.length}>{content}</h3>);
      else if (level === 2) blocks.push(<h3 key={blocks.length}>{content}</h3>);
      else if (level === 3) blocks.push(<h4 key={blocks.length}>{content}</h4>);
      else blocks.push(<h5 key={blocks.length}>{content}</h5>);
      continue;
    }
    if (/^\s*[-*]\s+/.test(line)) {
      flushParagraph(); if (list.length && ordered) flushList(); ordered = false;
      list.push(line.replace(/^\s*[-*]\s+/, ""));
      continue;
    }
    if (/^\s*\d+[.)]\s+/.test(line)) {
      flushParagraph(); if (list.length && !ordered) flushList(); ordered = true;
      list.push(line.replace(/^\s*\d+[.)]\s+/, ""));
      continue;
    }
    if (/^>\s?/.test(line)) {
      flushParagraph(); flushList();
      blocks.push(<blockquote key={blocks.length}>{inline(line.replace(/^>\s?/, ""))}</blockquote>);
      continue;
    }
    if (/^---+$/.test(line.trim())) {
      flushParagraph(); flushList(); blocks.push(<hr key={blocks.length}/>); continue;
    }
    paragraph.push(line.trim());
  }
  flushParagraph(); flushList();
  if (inCode && code.length) blocks.push(<pre key={blocks.length}><code>{code.join("\n")}</code></pre>);
  return <div className="lesson-markdown">{blocks}</div>;
}
