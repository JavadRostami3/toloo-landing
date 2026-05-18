# Strapi CMS architecture

## Content types

### `article`
- `title` ? string, required, unique
- `slug` ? UID from title, required, unique
- `excerpt` ? text, required
- `content` ? rich text, required
- `featuredImage` ? single image media field
- `category` ? enum: `education | product | projects | company | analysis`
- `metaTitle`, `metaDescription` ? optional SEO fields
- Draft & Publish ? enabled

### `newsletter-issue`
- `title` ? string, required, unique
- `slug` ? UID from title, required, unique
- `summary` ? text, required
- `body` ? rich text
- `issueNumber` ? integer, required, unique
- `sentAt` ? datetime, required
- `featuredImage` ? single image media field
- `metaTitle`, `metaDescription` ? optional SEO fields
- Draft & Publish ? enabled

### `newsletter-subscriber`
- `email` ? email, required, unique
- `status` ? enum: `active | unsubscribed`
- `source` ? enum: `footer | newsletter-page | admin`
- `subscribedAt` ? datetime

## Public API exposed to the frontend
- `GET /api/public/articles`
- `GET /api/public/articles/:slug`
- `GET /api/public/newsletter-issues`
- `POST /api/newsletter-subscribe`

## Local development
```bash
cd cms
npm install
npm run develop
```

Admin UI:
- `http://localhost:1337/admin`

Default local database:
- SQLite at `.tmp/data.db`

Production-ready database switch:
- Set `DATABASE_CLIENT=postgres`
- Provide `DATABASE_URL` or the standard `DATABASE_HOST`, `DATABASE_PORT`, `DATABASE_NAME`, `DATABASE_USERNAME`, `DATABASE_PASSWORD` environment variables.

## Editorial workflow
1. Create the first admin user in Strapi Admin.
2. Upload featured images through Media Library.
3. Create or edit articles and newsletter issues.
4. Publish entries only when they are ready; the public routes return published documents.
5. Seed content is inserted on first boot so the frontend has real CMS-backed data immediately.
