# Toloo Landing Page

طلوع — صفحه لندینگ (Desktop)

## پیاده‌سازی شده بر اساس طراحی Zeplin

### اجرا

```bash
npm install
npm run dev
```

سپس مرورگر را باز کنید: [http://localhost:3000](http://localhost:3000)

### بیلد

```bash
npm run build
npm start
```

### صفحات تازه

- `/news` — فهرست خبرها با تصویر شاخص
- `/news/[slug]` — قالب صفحه‌ی هر خبر
- `/newsletter` — صفحه‌ی خبرنامه و آرشیو شماره‌ها

### اتصال به Strapi

برای اتصال فرانت به Strapi، فایل `.env.example` را کپی کرده و مقادیر زیر را تنظیم کنید:

```bash
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
STRAPI_URL=http://localhost:1337
STRAPI_API_TOKEN=
```

مدل‌های محتوایی پیشنهادی و endpointهای مورد انتظار در `cms/README.md` مستند شده‌اند. تا قبل از آماده‌شدن CMS، فرانت از داده‌ی نمایشی داخلی استفاده می‌کند تا توسعه‌ی UI متوقف نشود.

### فونت‌ها

فونت **Kalameh** در `public/fonts/` قرار دارد.  
فونت‌های **Ayandeh**، **Sahel** و **Satoshi** باید به `public/fonts/` اضافه شوند.

### ساختار

```
toloo-landing/
├── components/
│   ├── Header.js
│   ├── Hero.js
│   ├── WhatWeDo.js
│   ├── AcademySpotlight.js
│   ├── ProductPromo.js
│   ├── WhyChoose.js
│   └── Footer.js
├── pages/
│   ├── _app.js
│   ├── _document.js
│   └── index.js
├── public/fonts/
├── styles/globals.css
├── tailwind.config.js
└── package.json
```

### تکنولوژی‌ها
- Next.js 14 (Pages Router)
- Tailwind CSS 3.4
- React 18
