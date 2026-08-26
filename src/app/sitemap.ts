import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://shubhamlondhe.vercel.app";
  return [
    { url: `${base}/`, lastModified: new Date(), priority: 1 },
    { url: `${base}/resume`, lastModified: new Date(), priority: 0.6 },
  ];
}
