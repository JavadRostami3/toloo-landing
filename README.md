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
