"use client";

import type { ReactNode } from "react";

const tick = String.fromCharCode(96);

function inline(text: string): ReactNode[] {
  const pattern = new RegExp("(\\*\\*[^*]+\\*\\*|\\*[^*]+\\*|" + tick + "[^" + tick + "]+" + tick + "|\\[[^\\]]+\\]\\([^)]+\\)|https?:\\/\\/[^\\s<>()]+)", "g");
  return text.split(pattern).filter(Boolean).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={index}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("*") && part.endsWith("*")) return <em key={index}>{part.slice(1, -1)}</em>;
    if (part.startsWith(tick) && part.endsWith(tick)) return <code key={index}>{part.slice(1, -1)}</code>;
    const markdownLink = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (markdownLink) {
      const safe = /^(https:\/\/|http:\/\/|mailto:)/i.test(markdownLink[2]);
      return safe ? <a key={index} href={markdownLink[2]} target="_blank" rel="noopener noreferrer">{markdownLink[1]}</a> : <span key={index}>{markdownLink[1]}</span>;
    }
    if (/^https?:\/\//i.test(part)) {
      const url = part.replace(/[.,;:!?]+$/, "");
      const trailing = part.slice(url.length);
      return <span key={index}><a href={url} target="_blank" rel="noopener noreferrer">{url}</a>{trailing}</span>;
    }
    return part;
  });
}

function isFlowDiagram(lines: string[]) {
  const meaningful = lines.map(line => line.trim()).filter(Boolean);
  return meaningful.length > 0 && meaningful.every(line => line.includes("->"));
}

function FlowDiagram({ lines }: { lines: string[] }) {
  const rows = lines.map(line => line.split("->").map(node => node.trim()).filter(Boolean));
  return (
    <figure className="lesson-flow-figure">
      <figcaption>Process and trust-boundary diagram</figcaption>
      <div className="lesson-flow-diagram" role="img" aria-label={rows.map(row => row.join(" then ")).join("; ")}>
        {rows.map((nodes, rowIndex) => (
          <div className="lesson-flow-row" key={rowIndex}>
            {nodes.map((node, nodeIndex) => (
              <span className="lesson-flow-segment" key={nodeIndex}>
                <span className="lesson-flow-node">{node}</span>
                {nodeIndex < nodes.length - 1 && <span className="lesson-flow-arrow" aria-hidden="true">→</span>}
              </span>
            ))}
          </div>
        ))}
      </div>
    </figure>
  );
}

function CodeBlock({ code, language }: { code: string[]; language: string }) {
  if (isFlowDiagram(code)) return <FlowDiagram lines={code} />;
  return (
    <div className="lesson-code-block">
      <div className="lesson-code-language">{language || "Example"}</div>
      <pre><code>{code.join("\n")}</code></pre>
    </div>
  );
}

export function LessonMarkdown({ markdown }: { markdown: string }) {
  const lines = markdown.split("\n");
  const blocks: ReactNode[] = [];
  let paragraph: string[] = [];
  let list: string[] = [];
  let ordered = false;
  let code: string[] = [];
  let codeLanguage = "";
  let inCode = false;

  const flushParagraph = () => {
    if (paragraph.length) {
      blocks.push(<p key={blocks.length}>{inline(paragraph.join(" "))}</p>);
      paragraph = [];
    }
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
    if (line.trim().startsWith(tick + tick + tick)) {
      flushParagraph();
      flushList();
      if (inCode) {
        blocks.push(<CodeBlock key={blocks.length} code={code} language={codeLanguage} />);
        code = [];
        codeLanguage = "";
        inCode = false;
      } else {
        codeLanguage = line.trim().slice(3).trim();
        inCode = true;
      }
      continue;
    }
    if (inCode) {
      code.push(line);
      continue;
    }
    if (!line.trim()) {
      flushParagraph();
      flushList();
      continue;
    }
    if (line.trim().startsWith("|")) {
      flushParagraph();
      flushList();
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        const cells = lines[i].trim().replace(/^\||\|$/g, "").split("|").map(cell => cell.trim());
        if (!cells.every(cell => /^:?-{3,}:?$/.test(cell))) rows.push(cells);
        i++;
      }
      i--;
      if (rows.length) {
        blocks.push(
          <div className="lesson-table-wrap" key={blocks.length}>
            <table>
              <thead><tr>{rows[0].map((cell, j) => <th key={j}>{inline(cell)}</th>)}</tr></thead>
              <tbody>{rows.slice(1).map((row, j) => <tr key={j}>{row.map((cell, k) => <td key={k}>{inline(cell)}</td>)}</tr>)}</tbody>
            </table>
          </div>
        );
      }
      continue;
    }
    const heading = line.match(/^(#{1,4})\s+(.+)$/);
    if (heading) {
      flushParagraph();
      flushList();
      const level = heading[1].length;
      const content = inline(heading[2]);
      if (level <= 2) blocks.push(<h3 key={blocks.length}>{content}</h3>);
      else if (level === 3) blocks.push(<h4 key={blocks.length}>{content}</h4>);
      else blocks.push(<h5 key={blocks.length}>{content}</h5>);
      continue;
    }
    if (/^\s*[-*]\s+/.test(line)) {
      flushParagraph();
      if (list.length && ordered) flushList();
      ordered = false;
      list.push(line.replace(/^\s*[-*]\s+/, ""));
      continue;
    }
    if (/^\s*\d+[.)]\s+/.test(line)) {
      flushParagraph();
      if (list.length && !ordered) flushList();
      ordered = true;
      list.push(line.replace(/^\s*\d+[.)]\s+/, ""));
      continue;
    }
    if (/^>\s?/.test(line)) {
      flushParagraph();
      flushList();
      blocks.push(<blockquote key={blocks.length}>{inline(line.replace(/^>\s?/, ""))}</blockquote>);
      continue;
    }
    if (/^---+$/.test(line.trim())) {
      flushParagraph();
      flushList();
      blocks.push(<hr key={blocks.length} />);
      continue;
    }
    paragraph.push(line.trim());
  }

  flushParagraph();
  flushList();
  if (inCode && code.length) blocks.push(<CodeBlock key={blocks.length} code={code} language={codeLanguage} />);
  return <div className="lesson-markdown">{blocks}</div>;
}
