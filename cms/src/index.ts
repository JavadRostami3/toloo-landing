import type { Core } from '@strapi/strapi';

const articleSeeds = [
  {
    title: 'طلوع چگونه آموزش، محصول و اجرا را به هم وصل می‌کند؟',
    slug: 'toloo-ecosystem',
    excerpt: 'نگاهی کوتاه به منطق پشت اکوسیستم طلوع و اینکه چرا این سه بازو کنار هم معنا پیدا می‌کنند.',
    content: 'طلوع از ابتدا فقط یک مجموعه آموزشی نبود. ما آموزش را کنار محصول و اجرای واقعی قرار دادیم تا دانشی که منتقل می‌شود، در میدان عمل هم زنده بماند.',
    publishedOn: '2026-05-10T08:00:00.000Z',
    category: 'analysis',
  },
  {
    title: 'معلم‌یار؛ از ایده تا محصولی برای کلاس واقعی',
    slug: 'moalemyar-product-story',
    excerpt: 'داستان ساخت معلم‌یار و اینکه چطور نیاز روزمره معلم‌ها به یک محصول عملی تبدیل شد.',
    content: 'محصول خوب از یک درد واقعی شروع می‌شود. معلم‌یار از دل نیاز معلم‌ها برای تولید سریع‌تر محتوای آموزشی شکل گرفت.',
    publishedOn: '2026-05-04T08:00:00.000Z',
    category: 'product',
  },
  {
    title: 'سه اصل برای طراحی مسیر یادگیری برنامه‌نویسی',
    slug: 'learning-path-principles',
    excerpt: 'تمرین، بازخورد و پیوستگی؛ سه اصلی که بدون آن‌ها آموزش برنامه‌نویسی فقط مصرف محتوا می‌شود.',
    content: 'مسیر یادگیری خوب باید از همان ابتدا دانشجو را وارد عمل کند. تمرین منظم، بازخورد سریع و اتصال روشن بین مراحل، یادگیری را به مهارت تبدیل می‌کند.',
    publishedOn: '2026-04-28T08:00:00.000Z',
    category: 'education',
  },
];

const newsletterSeeds = [
  {
    title: 'خبرنامه اردیبهشت ۱۴۰۵',
    slug: 'newsletter-ordibehesht-1405',
    summary: 'مرور تازه‌ترین دوره‌ها، خبرهای محصول و چند یادداشت کوتاه از تیم طلوع.',
    issueNumber: 2,
    sentAt: '2026-05-15T08:00:00.000Z',
  },
  {
    title: 'خبرنامه فروردین ۱۴۰۵',
    slug: 'newsletter-farvardin-1405',
    summary: 'شروع سال با نقشه راه تازه آکادمی و پشت‌صحنه چند پروژه در حال اجرا.',
    issueNumber: 1,
    sentAt: '2026-04-15T08:00:00.000Z',
  },
];

async function ensurePublishedDocument(strapi: Core.Strapi, uid: string, slug: string, data: Record<string, unknown>) {
  const existing = await strapi.documents(uid as any).findMany({ filters: { slug }, limit: 1 } as any);
  if (existing[0]) {
    await strapi.documents(uid as any).update({
      documentId: existing[0].documentId,
      data,
    } as any);
    await strapi.documents(uid as any).publish({ documentId: existing[0].documentId } as any);
    return;
  }

  const created = await strapi.documents(uid as any).create({ data } as any);
  await strapi.documents(uid as any).publish({ documentId: created.documentId } as any);
}

export default {
  register() {},

  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    strapi.log.info('Seeding editorial content if empty');
    for (const article of articleSeeds) {
      await ensurePublishedDocument(strapi, 'api::article.article', article.slug, article);
    }

    for (const issue of newsletterSeeds) {
      await ensurePublishedDocument(strapi, 'api::newsletter-issue.newsletter-issue', issue.slug, issue);
    }
  },
};
