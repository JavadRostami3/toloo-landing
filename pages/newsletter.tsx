import Head from "next/head";
import type { GetStaticProps, InferGetStaticPropsType } from "next";
import Image from "next/image";
import PageShell from "@/components/PageShell";
import NewsletterSignupForm from "@/components/NewsletterSignupForm";
import { getNewsletterIssues, type NewsletterIssue } from "@/lib/content";

export const getStaticProps = (async () => {
  const issues = (await getNewsletterIssues()).map((issue) => ({
    ...issue,
    sentAtLabel: new Intl.DateTimeFormat("fa-IR", {
      year: "numeric",
      month: "long",
    }).format(new Date(issue.sentAt)),
  }));
  return {
    props: { issues },
    revalidate: 60,
  };
}) satisfies GetStaticProps<{ issues: NewsletterIssue[] }>;

export default function NewsletterPage({ issues }: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <>
      <Head>
        <title>خبرنامه طلوع</title>
        <meta name="description" content="عضویت در خبرنامه طلوع و مرور شماره‌های منتشرشده" />
      </Head>
      <PageShell>
        <section className="newsletter-hero shell-wide">
          <div>
            <h1>خبرنامه طلوع</h1>
            <p>ماهانه، خلاصه‌ای دقیق از خبرهای آکادمی، محصول‌ها و پروژه‌های تازه را مستقیم دریافت کنید.</p>
          </div>

          <NewsletterSignupForm source="newsletter-page" />
        </section>

        <section className="shell-wide newsletter-list">
          {issues.map((issue) => (
            <article className="newsletter-issue" key={issue.slug}>
              <div className="newsletter-issue-media">
                {issue.featuredImage ? (
                  <Image
                    src={issue.featuredImage.url}
                    alt={issue.featuredImage.alternativeText ?? issue.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 280px"
                    className="newsletter-issue-image"
                  />
                ) : null}
              </div>
              <div>
                <time dateTime={issue.sentAt}>{issue.sentAtLabel}</time>
                <h2>{issue.title}</h2>
                <p>{issue.summary}</p>
              </div>
            </article>
          ))}
        </section>
      </PageShell>
    </>
  );
}
