import Head from "next/head";
import type { GetStaticProps, InferGetStaticPropsType } from "next";
import NewsCard from "@/components/NewsCard";
import PageShell from "@/components/PageShell";
import { getArticles, type Article } from "@/lib/content";

export const getStaticProps = (async () => {
  const articles = (await getArticles()).map((article) => ({
    ...article,
    publishedAtLabel: new Intl.DateTimeFormat("fa-IR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(new Date(article.publishedAt)),
  }));
  return {
    props: { articles },
    revalidate: 60,
  };
}) satisfies GetStaticProps<{ articles: Article[] }>;

export default function NewsIndexPage({ articles }: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <>
      <Head>
        <title>اخبار طلوع</title>
        <meta name="description" content="آخرین خبرها، تحلیل‌ها و به‌روزرسانی‌های طلوع" />
      </Head>
      <PageShell>
        <section className="editorial-hero shell-wide">
          <h1>اخبار طلوع</h1>
          <p>خبرها، تحلیل‌ها و روایت‌هایی از آموزش، محصول و پروژه‌های در حال حرکت طلوع.</p>
        </section>

        <section className="shell-wide news-grid">
          {articles.map((article) => (
            <NewsCard key={article.slug} article={article} />
          ))}
        </section>
      </PageShell>
    </>
  );
}
