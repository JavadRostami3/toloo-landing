export default {
  routes: [
    {
      method: 'POST',
      path: '/newsletter-subscribe',
      handler: 'newsletter-subscription.subscribe',
      config: {
        auth: false,
      },
    },
  ],
};
