import type { MetadataRoute } from "next";

const BASE = "https://miroiteriedescollines.fr";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${BASE}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${BASE}/catalogue`, lastModified: now, changeFrequency: "monthly", priority: 0.95 },
    { url: `${BASE}/verrieres`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/parois-de-douche`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/garde-corps`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/credences`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/dalles-de-sol`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/depannage-vitrerie`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/a-propos`, lastModified: now, changeFrequency: "yearly", priority: 0.7 },
    { url: `${BASE}/contact`, lastModified: now, changeFrequency: "yearly", priority: 0.85 },
    { url: `${BASE}/mentions-legales`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${BASE}/confidentialite`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ];
}
