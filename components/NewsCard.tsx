import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/lib/content";

export default function NewsCard({ article }: { article: Article & { publishedAtLabel?: string } }) {
  return (
    <article className="news-card">
      <Link href={`/news/${article.slug}`} className="news-card-media" aria-label={article.title}>
        {article.featuredImage ? (
          <Image
            src={article.featuredImage.url}
            alt={article.featuredImage.alternativeText ?? article.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="news-card-image"
          />
        ) : null}
      </Link>

      <div className="news-card-body">
        <div className="news-card-meta">
          {article.category ? <span>{article.category}</span> : null}
        </div>
        <h2>
          <Link href={`/news/${article.slug}`}>{article.title}</Link>
        </h2>
        <p>{article.excerpt}</p>
      </div>
    </article>
  );
}
