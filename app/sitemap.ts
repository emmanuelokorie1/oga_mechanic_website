import { MetadataRoute } from "next";
import { routes } from "@/constant/routes";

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
    { path: routes.signup, changeFrequency: "monthly", priority: 0.7 },
    { path: routes.privacy, changeFrequency: "yearly", priority: 0.3 },
    { path: routes.terms, changeFrequency: "yearly", priority: 0.3 },
  ];

  return entries.map(({ path, changeFrequency, priority }) => {
    const normalizedPath =
      path === "" ? "" : path.startsWith("/") ? path : `/${path}`;
    return {
      url: `${baseUrl}${normalizedPath}`,
      lastModified,
      changeFrequency,
      priority,
    };
  });
}
