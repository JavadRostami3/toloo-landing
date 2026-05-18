import type { Context } from 'koa';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default {
  async subscribe(ctx: Context) {
    const email = String(ctx.request.body?.email ?? '').trim().toLowerCase();
    const source = String(ctx.request.body?.source ?? 'newsletter-page');

    if (!emailPattern.test(email)) {
      return ctx.badRequest('A valid email is required.');
    }

    const existing = await strapi.documents('api::newsletter-subscriber.newsletter-subscriber').findMany({
      filters: { email },
      limit: 1,
    });

    if (existing[0]) {
      if (existing[0].status !== 'active') {
        await strapi.documents('api::newsletter-subscriber.newsletter-subscriber').update({
          documentId: existing[0].documentId,
          data: { status: 'active', source } as any,
        });
      }

      ctx.body = { ok: true, alreadySubscribed: true };
      return;
    }

    await strapi.documents('api::newsletter-subscriber.newsletter-subscriber').create({
      data: {
        email,
        source: source === 'footer' ? 'footer' : 'newsletter-page',
        status: 'active',
        subscribedAt: new Date().toISOString(),
      } as any,
    });

    ctx.body = { ok: true, alreadySubscribed: false };
  },
};
