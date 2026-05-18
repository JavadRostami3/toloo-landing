import Link from "next/link";
import NewsCard from "./NewsCard";
import type { Article } from "@/lib/content";

export default function LatestNews({ articles }: { articles: Article[] }) {
  return (
    <section className="latest-news shell-wide">
      <div className="latest-news-head">
        <div>
          <span>اخبار طلوع</span>
          <h2>تازه‌ترین روایت‌ها از مسیر ما</h2>
        </div>
        <Link href="/news">مشاهده همه خبرها</Link>
      </div>

      <div className="news-grid latest-news-grid">
        {articles.slice(0, 3).map((article) => (
          <NewsCard key={article.slug} article={article} />
        ))}
      </div>
    </section>
  );
}
