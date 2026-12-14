import { INDUSTRY_PAGES } from "./content";
import { guides, pathFor } from "./guides";

export const menus = [
  ...(["services", "solutions"] as const).map((group) => ({
    label: group === "services" ? "Services" : "Business solutions",
    href: "/" + group,
    links: guides
      .filter((g) => g.group === group)
      .map((g) => ({
        href: pathFor(g),
        label: g.title.replace(" in Melbourne", ""),
      })),
  })),
  {
    label: "Industries",
    href: "/industries",
    links: INDUSTRY_PAGES.map((i) => ({
      href: "/industries/" + i.slug,
      label: i.name,
    })),
  },
];
