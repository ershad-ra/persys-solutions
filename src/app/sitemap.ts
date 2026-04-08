import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.persys.fr";
  const lastModified = new Date();

  const routes = [
    "",
    "/tech",
    "/vision",
    "/tance",
    "/expert",
    "/clients",
    "/contact",
    "/mentions-legales",
    "/confidentialite"
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: lastModified,
    changeFrequency: "monthly" as const,
    // La page d'accueil a une priorité de 1, les autres 0.8, et les pages légales 0.3
    priority: route === "" ? 1 : (route.includes("legales") || route.includes("confidentialite") ? 0.3 : 0.8),
  }));
}