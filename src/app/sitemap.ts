import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { staticRoutes } from "@/content/navigation";
import { publishedTeam } from "@/content/team";
import { publishedTestimonials } from "@/content/testimonials";
import { treatmentCategories, treatments, treatmentHref } from "@/content/treatments";
import type { AppPath } from "@/content/types";
import { routing, type AppLocale } from "@/i18n/routing";
import { hreflangAlternates, localizedUrl } from "@/lib/metadata";
import { getPostSlugs } from "@/sanity/posts";

function entries(path: AppPath, locales: readonly AppLocale[] = routing.locales): MetadataRoute.Sitemap {
  return locales.map((locale) => ({
    url: localizedUrl(locale, path),
    alternates: { languages: hreflangAlternates(path) },
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Build per request (not once at deploy) so new Sanity posts show up.
  // getPostSlugs is still cached for about a minute.
  await connection();

  const dynamicRoutes: AppPath[] = [
    ...treatmentCategories.map((c) => `/treatments/${c.slug}` as AppPath),
    ...treatments.map((t) => treatmentHref(t) as AppPath),
    ...publishedTeam.filter((m) => !m.isLead).map((m) => `/clinic/team/${m.slug}` as AppPath),
    ...publishedTestimonials.map((t) => `/results/patient-stories/${t.slug}` as AppPath),
  ];

  const blogSlugs = await getPostSlugs();

  return [
    ...[...staticRoutes, ...dynamicRoutes].flatMap((path) => entries(path)),
    ...blogSlugs.flatMap((slug) => entries(`/blog/${slug}` as AppPath)),
  ];
}
