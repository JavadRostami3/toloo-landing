import type { NextApiRequest, NextApiResponse } from "next";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ message: "Method not allowed" });
  }

  const strapiUrl = process.env.STRAPI_URL ?? process.env.NEXT_PUBLIC_STRAPI_URL;
  if (!strapiUrl) {
    return res.status(503).json({ message: "CMS is not configured" });
  }

  const response = await fetch(`${strapiUrl}/api/newsletter-subscribe`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: req.body?.email,
      source: req.body?.source,
    }),
  });

  const payload = await response.json().catch(() => ({}));
  return res.status(response.status).json(payload);
}
