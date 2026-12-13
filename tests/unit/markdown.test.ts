import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { createElement, Fragment } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ARTICLES } from "@/content/articles";
import { fillTemplate, markdownToText, renderMarkdown } from "@/lib/markdown";

function html(source: string, options?: Parameters<typeof renderMarkdown>[1]) {
  const { content, headings } = renderMarkdown(source, options);
  return { markup: renderToStaticMarkup(createElement(Fragment, null, ...content)), headings };
}

describe("renderMarkdown", () => {
  test("renders headings with unique ids for the table of contents", () => {
    const { markup, headings } = html("## Getting started\n\nText.\n\n## Getting started\n\n### Details");
    assert.match(markup, /<h2 id="getting-started">Getting started<\/h2>/);
    assert.deepEqual(
      headings.map((h) => [h.level, h.id]),
      [
        [2, "getting-started"],
        [2, "getting-started-2"],
        [3, "details"],
      ],
    );
  });

  test("escapes raw HTML instead of rendering it", () => {
    const { markup } = html('Hello <script>alert("x")</script> <img src=x onerror=alert(1)>');
    assert.ok(!markup.includes("<script>"));
    assert.ok(!markup.includes("<img"));
    assert.ok(markup.includes("&lt;script&gt;"));
  });

  test("only renders safe links", () => {
    const { markup } = html("[Docs](https://example.com) [Contact](/contact) [Bad](javascript:alert(1)) [Data](data:text/html,x)");
    assert.match(markup, /<a href="https:\/\/example.com" target="_blank" rel="noopener noreferrer">Docs<\/a>/);
    assert.match(markup, /<a href="\/contact">Contact<\/a>/);
    assert.ok(!markup.includes("javascript:"));
    assert.ok(!markup.includes("data:text"));
    assert.ok(markup.includes("Bad"));
  });

  test("renders lists, tables, quotes and inline formatting", () => {
    const source = [
      "- **Bold** item",
      "- *Italic* item",
      "",
      "1. First",
      "2. Second",
      "",
      "| Area | Hours |",
      "| --- | --- |",
      "| Design | 80–140 |",
      "",
      "> A quote",
      "",
      "Use `code` here.",
    ].join("\n");
    const { markup } = html(source);
    assert.match(markup, /<ul>.*<strong>Bold<\/strong>.*<\/ul>/s);
    assert.match(markup, /<ol>.*First.*Second.*<\/ol>/s);
    assert.match(markup, /<table>.*<th[^>]*>Area<\/th>.*<td[^>]*>Design<\/td>.*<\/table>/s);
    assert.match(markup, /<blockquote>.*A quote.*<\/blockquote>/s);
    assert.match(markup, /<code>code<\/code>/);
  });

  test("shows review notes only when asked", () => {
    const source = "Intro.\n\n[[REVIEW: Confirm the refund window with your lawyer.]]\n\nOutro.";
    assert.ok(!html(source).markup.includes("refund window"));
    assert.ok(html(source, { showReviewNotes: true }).markup.includes("refund window"));
    assert.ok(!markdownToText(source).includes("refund window"));
  });
});

describe("templates and plain text", () => {
  test("fillTemplate replaces known placeholders and leaves unknown ones visible", () => {
    assert.equal(fillTemplate("{{companyName}} at {{address}} ({{unknown}})", { companyName: "EpicSoft", address: "Hamilton" }), "EpicSoft at Hamilton ({{unknown}})");
  });

  test("markdownToText strips formatting", () => {
    assert.equal(markdownToText("## Title\n\nSome **bold** and [a link](/contact)."), "Title Some bold and a link.");
  });
});

describe("articles", () => {
  for (const article of ARTICLES) {
    test(`${article.slug} renders with a clear structure`, () => {
      const { markup, headings } = html(article.body);
      assert.ok(headings.filter((h) => h.level === 2).length >= 5, "at least five sections");
      assert.ok(!markup.includes("${"), "no unrendered template expressions");
      assert.ok(markdownToText(article.body).split(" ").length >= 450, "a full article, not a stub");
    });
  }
});
