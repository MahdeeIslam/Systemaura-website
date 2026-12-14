import type { Metadata } from "next";
import { COMPANY } from "./content";
export const origin = "https://systemaura.com.au";
export const live =
  process.env.VERCEL_ENV === "production" ||
  (!process.env.VERCEL_ENV && process.env.SITE_INDEXING === "production");
export const image = origin + "/share";
export function seo(
  path: string,
  title: string,
  description: string,
  article = false,
): Metadata {
  const url = origin + path;
  const full = title + " | " + COMPANY.name;
  return {
    title: full,
    description,
    alternates: { canonical: url },
    openGraph: {
      url,
      title: full,
      description,
      siteName: COMPANY.name,
      locale: "en_AU",
      type: article ? "article" : "website",
      images: [{ url: image, width: 1200, height: 630, alt: COMPANY.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: full,
      description,
      images: [image],
    },
  };
}
const org = { "@id": origin + "/#organisation" };
const site = { "@id": origin + "/#website" };
export function Schema({
  path,
  title,
  description,
  kind,
  date,
  updated,
  author,
  picture,
}: {
  path: string;
  title: string;
  description: string;
  kind?: "Service" | "Article";
  date?: string;
  updated?: string;
  author?: string;
  picture?: string;
}) {
  const url = origin + path;
  const [, group, slug] = path.split("/");
  const crumbs = [
    ["Home", "/"],
    ...(slug ? [[group[0].toUpperCase() + group.slice(1), "/" + group]] : []),
    ...(group ? [[title, path]] : []),
  ];
  const graph = [
    {
      ...org,
      "@type": "Organization",
      name: COMPANY.name,
      url: origin + "/",
      telephone: COMPANY.phone,
      email: COMPANY.email,
      location: { "@type": "City", name: COMPANY.location },
    },
    {
      ...site,
      "@type": "WebSite",
      url: origin + "/",
      name: COMPANY.name,
      publisher: org,
      inLanguage: "en-AU",
    },
    {
      "@type": "WebPage",
      "@id": url + "#page",
      url,
      name: title,
      description,
      isPartOf: site,
      inLanguage: "en-AU",
      breadcrumb: group ? { "@id": url + "#breadcrumbs" } : undefined,
    },
    ...(group
      ? [
          {
            "@type": "BreadcrumbList",
            "@id": url + "#breadcrumbs",
            itemListElement: crumbs.map(([name, p], i) => ({
              "@type": "ListItem",
              position: i + 1,
              name,
              item: origin + p,
            })),
          },
        ]
      : []),
    ...(kind
      ? [
          {
            "@type": kind,
            "@id": url + "#main",
            url,
            name: title,
            description,
            mainEntityOfPage: { "@id": url + "#page" },
            ...(kind === "Service"
              ? { provider: org, serviceType: title }
              : {
                  headline: title,
                  datePublished: date,
                  dateModified: updated,
                  image: picture || image,
                  author: author ? { "@type": "Person", name: author } : org,
                  publisher: org,
                }),
          },
        ]
      : []),
  ];
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": graph,
        }).replace(/</g, "\\u003c"),
      }}
    />
  );
}
