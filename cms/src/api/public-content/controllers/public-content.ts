import type { Context } from 'koa';

export default {
  async articles(ctx: Context) {
    const data = await strapi.documents('api::article.article').findMany({
      status: 'published',
      sort: ['publishedOn:desc'],
      populate: ['featuredImage'],
    } as any);

    ctx.body = { data };
  },

  async articleBySlug(ctx: Context) {
    const data = await strapi.documents('api::article.article').findMany({
      status: 'published',
      filters: { slug: ctx.params.slug },
      populate: ['featuredImage'],
      limit: 1,
    } as any);

    if (!data[0]) {
      return ctx.notFound('Article not found');
    }

    ctx.body = { data: data[0] };
  },

  async newsletterIssues(ctx: Context) {
    const data = await strapi.documents('api::newsletter-issue.newsletter-issue').findMany({
      status: 'published',
      sort: ['sentAt:desc'],
      populate: ['featuredImage'],
    } as any);

    ctx.body = { data };
  },
};
