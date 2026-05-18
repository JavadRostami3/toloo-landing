export default {
  routes: [
    {
      method: 'GET',
      path: '/public/articles',
      handler: 'public-content.articles',
      config: { auth: false },
    },
    {
      method: 'GET',
      path: '/public/articles/:slug',
      handler: 'public-content.articleBySlug',
      config: { auth: false },
    },
    {
      method: 'GET',
      path: '/public/newsletter-issues',
      handler: 'public-content.newsletterIssues',
      config: { auth: false },
    },
  ],
};
