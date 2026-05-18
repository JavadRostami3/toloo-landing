export type StrapiImage = {
  url: string;
  alternativeText?: string | null;
  width?: number | null;
  height?: number | null;
};

export type Article = {
  id: number;
  documentId?: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  publishedAt: string;
  featuredImage?: StrapiImage | null;
  category?: string | null;
};

export type NewsletterIssue = {
  id: number;
  documentId?: string;
  title: string;
  slug: string;
  summary: string;
  sentAt: string;
  featuredImage?: StrapiImage | null;
};

const STRAPI_URL = process.env.STRAPI_URL ?? process.env.NEXT_PUBLIC_STRAPI_URL ?? "";
const STRAPI_TOKEN = process.env.STRAPI_API_TOKEN;

const demoArticles: Article[] = [
  {
    id: 1,
    title: "طلوع چگونه آموزش، محصول و اجرا را به هم وصل می‌کند؟",
    slug: "toloo-ecosystem",
    excerpt: "نگاهی کوتاه به منطق پشت اکوسیستم طلوع و اینکه چرا این سه بازو کنار هم معنا پیدا می‌کنند.",
    content:
      "طلوع از ابتدا فقط یک مجموعه آموزشی نبود. ما آموزش را کنار محصول و اجرای واقعی قرار دادیم تا دانشی که منتقل می‌شود، در میدان عمل هم زنده بماند.",
    publishedAt: "2026-05-10T08:00:00.000Z",
    category: "تحلیل",
    featuredImage: { url: "/images/academy-big.png", alternativeText: "فضای آموزشی طلوع" },
  },
  {
    id: 2,
    title: "معلم‌یار؛ از ایده تا محصولی برای کلاس واقعی",
    slug: "moalemyar-product-story",
    excerpt: "داستان ساخت معلم‌یار و اینکه چطور نیاز روزمره معلم‌ها به یک محصول عملی تبدیل شد.",
    content:
      "محصول خوب از یک درد واقعی شروع می‌شود. معلم‌یار از دل نیاز معلم‌ها برای تولید سریع‌تر محتوای آموزشی شکل گرفت.",
    publishedAt: "2026-05-04T08:00:00.000Z",
    category: "تحلیل",
    featuredImage: { url: "/images/MoalemYarSection.png", alternativeText: "معلم‌یار" },
  },
  {
    id: 3,
    title: "سه اصل برای طراحی مسیر یادگیری برنامه‌نویسی",
    slug: "learning-path-principles",
    excerpt: "تمرین، بازخورد و پیوستگی؛ سه اصلی که بدون آن‌ها آموزش برنامه‌نویسی فقط مصرف محتوا می‌شود.",
    content:
      "مسیر یادگیری خوب باید از همان ابتدا دانشجو را وارد عمل کند. تمرین منظم، بازخورد سریع و اتصال روشن بین هر مرحله با مرحله بعدی، یادگیری را به مهارت قابل استفاده تبدیل می‌کند.",
    publishedAt: "2026-04-28T08:00:00.000Z",
    category: "تحلیل",
    featuredImage: { url: "/images/toloo slider.png", alternativeText: "آکادمی طلوع" },
  },
];

const demoNewsletterIssues: NewsletterIssue[] = [
  {
    id: 1,
    title: "خبرنامه اردیبهشت ۱۴۰۵",
    slug: "newsletter-ordibehesht-1405",
    summary: "مرور تازه‌ترین دوره‌ها، خبرهای محصول و چند یادداشت کوتاه از تیم طلوع.",
    sentAt: "2026-05-15T08:00:00.000Z",
    featuredImage: { url: "/images/AmoozeshYar.png", alternativeText: "خبرنامه اردیبهشت" },
  },
  {
    id: 2,
    title: "خبرنامه فروردین ۱۴۰۵",
    slug: "newsletter-farvardin-1405",
    summary: "شروع سال با نقشه راه تازه آکادمی و پشت‌صحنه چند پروژه در حال اجرا.",
    sentAt: "2026-04-15T08:00:00.000Z",
    featuredImage: { url: "/images/Moalemyar.png", alternativeText: "خبرنامه فروردین" },
  },
];

function absoluteMediaUrl(url?: string | null) {
  if (!url) return undefined;
  if (url.startsWith("http")) return url;
  if (!STRAPI_URL) return url;
  return `${STRAPI_URL}${url}`;
}

async function strapiFetch<T>(path: string): Promise<T | null> {
  if (!STRAPI_URL) return null;

  try {
    const response = await fetch(`${STRAPI_URL}/api${path}`, {
      headers: STRAPI_TOKEN ? { Authorization: `Bearer ${STRAPI_TOKEN}` } : undefined,
    });

    if (!response.ok) {
      throw new Error(`Strapi request failed: ${response.status}`);
    }

    return response.json() as Promise<T>;
  } catch (error) {
    console.warn(`Strapi request skipped for ${path}:`, error);
    return null;
  }
}

type StrapiCollectionResponse<T> = { data: T[] };

type StrapiArticle = Omit<Article, "featuredImage"> & {
  publishedOn?: string | null;
  featuredImage?: StrapiImage | null;
};

type StrapiNewsletterIssue = Omit<NewsletterIssue, "featuredImage"> & {
  featuredImage?: StrapiImage | null;
};

function normalizeArticle(article: StrapiArticle): Article {
  const categoryLabels: Record<string, string> = {
    education: "آموزش",
    product: "محصول",
    projects: "پروژه‌ها",
    company: "شرکت",
    analysis: "تحلیل",
  };

  return {
    ...article,
    publishedAt: article.publishedOn ?? article.publishedAt,
    category: article.category ? categoryLabels[article.category] ?? article.category : null,
    featuredImage: article.featuredImage
      ? { ...article.featuredImage, url: absoluteMediaUrl(article.featuredImage.url) ?? article.featuredImage.url }
      : null,
  };
}

function normalizeNewsletterIssue(issue: StrapiNewsletterIssue): NewsletterIssue {
  return {
    ...issue,
    featuredImage: issue.featuredImage
      ? { ...issue.featuredImage, url: absoluteMediaUrl(issue.featuredImage.url) ?? issue.featuredImage.url }
      : null,
  };
}

export async function getArticles(): Promise<Article[]> {
  const response = await strapiFetch<StrapiCollectionResponse<StrapiArticle>>(
    "/public/articles"
  );

  return response
    ? response.data
        .map(normalizeArticle)
        .sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt))
    : demoArticles;
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const response = await strapiFetch<{ data: StrapiArticle }>(
    `/public/articles/${encodeURIComponent(slug)}`
  );

  if (!response) return demoArticles.find((article) => article.slug === slug) ?? null;
  return response.data ? normalizeArticle(response.data) : null;
}

export async function getNewsletterIssues(): Promise<NewsletterIssue[]> {
  const response = await strapiFetch<StrapiCollectionResponse<StrapiNewsletterIssue>>(
    "/public/newsletter-issues"
  );

  return response ? response.data.map(normalizeNewsletterIssue) : demoNewsletterIssues;
}
