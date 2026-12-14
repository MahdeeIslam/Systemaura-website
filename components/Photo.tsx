import Image from "next/image";
const alt = {
  plans: "A workshop drawing being checked against plans",
  office: "Colleagues reviewing work together at a table",
  measure: "Checking measurements on a technical drawing",
  factory: "An operator checking a machine in a production facility",
  workshop: "A welder working on a fabrication job",
  joinery: "Workshop tools arranged by size",
  construction: "Construction crew preparing a concrete floor",
  retail: "Clothing on display in a retail store",
  hospitality: "Plated meal at a restaurant table",
  tools: "A cordless drill on a work surface",
};
export type Scene = keyof typeof alt;
const scenes: Record<string, Scene> = {
  manufacturing: "factory",
  "glass-manufacturers": "measure",
  "cabinet-makers": "joinery",
  construction: "construction",
  trades: "tools",
  retail: "retail",
  "professional-services": "office",
  "hospitality-and-tourism": "hospitality",
  "reduce-admin-costs": "office",
  "construction-quoting": "plans",
  "outgrown-excel": "measure",
  "connect-business-software": "factory",
  "business-automation": "factory",
  "custom-software-development": "plans",
  "software-integration": "measure",
  "website-development": "office",
  "crm-and-sales": "office",
  "quoting-and-job-management": "construction",
  "business-operations": "workshop",
  "invoicing-and-financial-management": "plans",
};
export function scene(slug: string) {
  return scenes[slug] ?? "plans";
}
export function Photo({
  name,
  priority = false,
  wide = false,
}: {
  name: Scene;
  priority?: boolean;
  wide?: boolean;
}) {
  return (
    <div className="photo">
      <Image
        src={`/photos/${name}.webp`}
        alt={alt[name]}
        priority={priority}
        fill
        sizes={wide ? "100vw" : "(max-width: 850px) 100vw, 560px"}
        className="object-cover"
      />
    </div>
  );
}
