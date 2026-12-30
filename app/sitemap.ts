import { MetadataRoute } from "next";
import { routes } from "@/constant/routes";
import { blogArticles } from "@/constant/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.ogamechanic.org";
  const lastModified = new Date();

  const entries: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }> = [
    { path: "", changeFrequency: "daily", priority: 1.0 },
    { path: routes.services, changeFrequency: "weekly", priority: 0.9 },
    { path: routes.about, changeFrequency: "monthly", priority: 0.8 },
    { path: routes.contact, changeFrequency: "monthly", priority: 0.8 },
    { path: routes.mechanicCenter, changeFrequency: "monthly", priority: 0.8 },
    { path: routes.pricing, changeFrequency: "monthly", priority: 0.8 },
    { path: routes.fleets, changeFrequency: "monthly", priority: 0.8 },
    { path: routes.safety, changeFrequency: "monthly", priority: 0.8 },
    { path: routes.blog, changeFrequency: "weekly", priority: 0.8 },
    { path: routes.helpCenter, changeFrequency: "monthly", priority: 0.7 },
    { path: routes.signup, changeFrequency: "monthly", priority: 0.7 },
    { path: routes.careers, changeFrequency: "monthly", priority: 0.6 },
    { path: routes.press, changeFrequency: "monthly", priority: 0.5 },
    { path: routes.privacy, changeFrequency: "yearly", priority: 0.3 },
    { path: routes.terms, changeFrequency: "yearly", priority: 0.3 },
    { path: routes.deleteAccount, changeFrequency: "yearly", priority: 0.2 },
  ];

  const staticEntries = entries.map(({ path, changeFrequency, priority }) => {
    const normalizedPath =
      path === "" ? "" : path.startsWith("/") ? path : `/${path}`;
    return {
      url: `${baseUrl}${normalizedPath}`,
      lastModified,
      changeFrequency,
      priority,
    };
  });

  const blogEntries: MetadataRoute.Sitemap = blogArticles.map((article) => ({
    url: `${baseUrl}/blog/${article.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticEntries, ...blogEntries];
}
