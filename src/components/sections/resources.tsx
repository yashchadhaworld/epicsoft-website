import Link from "next/link";
import type { Article } from "@/content/articles";
import { cn } from "@/lib/utils";

export interface ResourceCardData {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readingMinutes?: number;
}

export function ResourceCards({ articles, className }: { articles: (Article | ResourceCardData)[]; className?: string }) {
  return (
    <ul className={cn("grid gap-6 md:grid-cols-2 lg:grid-cols-3", className)}>
      {articles.map((article) => (
        <li key={article.slug}>
          <Link
            href={`/resources/${article.slug}`}
            className="group flex h-full flex-col rounded-2xl bg-white p-6 ring-1 ring-inset ring-steel-200 transition-colors hover:ring-signal-200"
          >
            <p className="text-sm text-steel-500">
              {article.category}
              {article.readingMinutes ? <span className="text-steel-400">, {article.readingMinutes} min read</span> : null}
            </p>
            <h3 className="mt-3 text-h3 text-steel-900 group-hover:text-signal-700">{article.title}</h3>
            <p className="mt-2.5 flex-1 leading-relaxed text-steel-600">{article.excerpt}</p>
            <span className="mt-5 text-sm font-medium text-signal-700">Read the guide</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
