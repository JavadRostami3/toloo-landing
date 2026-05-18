import Head from "next/head";
import Image from "next/image";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { GetStaticPaths, GetStaticProps, InferGetStaticPropsType } from "next";
import PageShell from "@/components/PageShell";
import { getArticleBySlug, getArticles, type Article } from "@/lib/content";

export const getStaticPaths = (async () => {
  const articles = await getArticles();
  return {
    paths: articles.map((article) => ({ params: { slug: article.slug } })),
    fallback: "blocking",
  };
}) satisfies GetStaticPaths;

export const getStaticProps = (async ({ params }) => {
  const slug = typeof params?.slug === "string" ? params.slug : "";
  const article = await getArticleBySlug(slug);

  if (!article) {
    return { notFound: true };
  }

  return {
    props: {
      article: {
        ...article,
        publishedAtLabel: new Intl.DateTimeFormat("fa-IR", {
          year: "numeric",
          month: "long",
          day: "numeric",
        }).format(new Date(article.publishedAt)),
      },
    },
    revalidate: 60,
  };
}) satisfies GetStaticProps<{ article: Article }>;

export default function NewsArticlePage({ article }: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <>
      <Head>
        <title>{article.title}</title>
        <meta name="description" content={article.excerpt} />
      </Head>
      <PageShell>
        <article className="article-shell shell-article">
          <header className="article-header">
            <div className="article-meta">
              {article.category ? <span>{article.category}</span> : null}
              <time dateTime={article.publishedAt}>{article.publishedAtLabel}</time>
            </div>
            <h1>{article.title}</h1>
            <p>{article.excerpt}</p>
          </header>

          {article.featuredImage ? (
            <div className="article-cover">
              <Image
                src={article.featuredImage.url}
                alt={article.featuredImage.alternativeText ?? article.title}
                fill
                sizes="(max-width: 900px) 100vw, 960px"
                className="article-cover-image"
              />
            </div>
          ) : null}

          <div className="article-content">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                img: ({ src, alt }) => (
                  <img
                    src={src}
                    alt={alt ?? ""}
                    className="article-inline-image"
                    loading="lazy"
                  />
                ),
              }}
            >
              {article.content}
            </ReactMarkdown>
          </div>
        </article>
      </PageShell>
    </>
  );
}
