# راهنمای استقرار Toloo Landing + Strapi CMS

این راهنما فرض می‌کند فرانت‌اند Next.js همین حالا روی دامنه اصلی شما بالا آمده و می‌خواهید CMS را روی یک زیردامنه مثل `cms.example.com` مستقر کنید.

## 1. معماری نهایی

- دامنه اصلی: فرانت‌اند Next.js
- زیردامنه CMS: Strapi Admin + API
- پایگاه داده: PostgreSQL
- وب‌سرور جلویی: Nginx
- اجرای Strapi: Node.js process manager مثل PM2

در این پروژه، مدل‌های محتوایی Strapi از قبل داخل کد تعریف شده‌اند و لازم نیست آن‌ها را روی سرور از نو بسازید:

- `cms/src/api/article/...`
- `cms/src/api/newsletter-issue/...`
- `cms/src/api/newsletter-subscriber/...`

## 2. تنظیم DNS برای زیردامنه CMS

در DNS Zone دامنه اصلی:

1. یک رکورد `A` بسازید:
   - **Name / Host:** `cms`
   - **Value:** آی‌پی سروری که Strapi روی آن نصب می‌شود
   - **TTL:** مقدار پیش‌فرض یا 300 ثانیه
2. اگر از IPv6 استفاده می‌کنید، یک رکورد `AAAA` متناظر هم بسازید.
3. اگر CMS روی همان سرور دامنه اصلی است، همین کافی است.
4. اگر پشت CDN یا reverse proxy بیرونی هستید، بسته به سرویس می‌توانید به‌جای `A` از `CNAME` هم استفاده کنید؛ اما برای یک VPS معمولی، `A` مستقیم شفاف‌ترین گزینه است.

بعد از انتشار DNS:

```bash
dig +short cms.example.com
```

## 3. نصب PostgreSQL

روی Ubuntu:

```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo -u postgres psql
```

داخل محیط PostgreSQL:

```sql
CREATE DATABASE toloo_cms;
CREATE USER toloo_cms_user WITH ENCRYPTED PASSWORD 'CHANGE_ME_STRONG_PASSWORD';
GRANT ALL PRIVILEGES ON DATABASE toloo_cms TO toloo_cms_user;
\q
```

## 4. آماده‌سازی Strapi روی سرور

```bash
git clone https://github.com/javadrostami3/toloo-landing.git
cd toloo-landing/cms
npm ci
cp .env.example .env
```

فایل `cms/.env` برای production:

```env
HOST=0.0.0.0
PORT=1337
PUBLIC_URL=https://cms.example.com
IS_PROXIED=true
FRONTEND_URL=https://example.com

APP_KEYS=replace1,replace2,replace3,replace4
API_TOKEN_SALT=replace_me
ADMIN_JWT_SECRET=replace_me
TRANSFER_TOKEN_SALT=replace_me
JWT_SECRET=replace_me
ENCRYPTION_KEY=replace_me

DATABASE_CLIENT=postgres
DATABASE_HOST=127.0.0.1
DATABASE_PORT=5432
DATABASE_NAME=toloo_cms
DATABASE_USERNAME=toloo_cms_user
DATABASE_PASSWORD=CHANGE_ME_STRONG_PASSWORD
DATABASE_SCHEMA=public
DATABASE_SSL=false
```

برای تولید secretها:

```bash
openssl rand -base64 32
```

سپس:

```bash
npm run build
npm run start
```

## 5. اجرای پایدار با PM2

```bash
sudo npm install -g pm2
cd /path/to/toloo-landing/cms
pm2 start npm --name toloo-cms -- start
pm2 save
pm2 startup
```

## 6. تنظیم Nginx برای زیردامنه CMS

```nginx
server {
    listen 80;
    server_name cms.example.com;

    location / {
        proxy_pass http://127.0.0.1:1337;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

سپس:

```bash
sudo nginx -t
sudo systemctl reload nginx
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d cms.example.com
```

## 7. اتصال فرانت‌اند به CMS جدید

در env فرانت‌اند production:

```env
NEXT_PUBLIC_STRAPI_URL=https://cms.example.com
STRAPI_URL=https://cms.example.com
STRAPI_API_TOKEN=
```

بعد از تغییر env:

```bash
npm run build
npm run start
```

## 8. مدل‌های محتوا

### Article
- `title`
- `slug`
- `excerpt`
- `content`
- `publishedOn`
- `featuredImage`
- `category`
- `metaTitle`
- `metaDescription`

### Newsletter Issue
- `title`
- `slug`
- `summary`
- `body`
- `issueNumber`
- `sentAt`
- `featuredImage`
- `metaTitle`
- `metaDescription`

### Newsletter Subscriber
- `email`
- `status`
- `source`
- `subscribedAt`

نکته مهم: Content-type Builder فقط در محیط development در دسترس است؛ بنابراین در production باید schemaها از طریق کد deploy شوند، نه اینکه بخواهید مدل‌ها را در پنل production از صفر بسازید.

## 9. ساخت اولین ادمین و انتشار محتوا

1. وارد `https://cms.example.com/admin` شوید.
2. اولین admin user را بسازید.
3. در Content Manager برای `Article` خبر جدید بسازید.
4. تصویر شاخص و متن را وارد کنید.
5. روی Publish بزنید.
6. فرانت‌اند را بررسی کنید.

## 10. انتقال داده از لوکال

اگر تعداد محتوا کم است، کم‌ریسک‌ترین روش این است که schemaها را از repo deploy کنید و محتوا را دوباره در production وارد کنید. اگر بعداً داده زیاد شد، برای انتقال حرفه‌ای از ابزارهای export/import یا migration مناسب همان محیط استفاده کنید.

## 11. چک‌لیست نهایی

- DNS زیردامنه resolve می‌شود
- HTTPS فعال است
- PostgreSQL ساخته شده و credentials درست‌اند
- `PUBLIC_URL` روی آدرس واقعی CMS تنظیم شده
- `FRONTEND_URL` روی دامنه اصلی سایت تنظیم شده
- Strapi build شده و با PM2 اجرا می‌شود
- Nginx درخواست‌ها را به `127.0.0.1:1337` proxy می‌کند
- env فرانت‌اند به زیردامنه CMS اشاره می‌کند
- ایجاد مقاله جدید در CMS روی فرانت دیده می‌شود
