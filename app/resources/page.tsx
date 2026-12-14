import { Hub } from "@/components/GuidePage";
import { hubs } from "@/lib/guides";
import { seo } from "@/lib/seo";
export const metadata = seo(
  "/resources",
  ...(hubs.resources as [string, string]),
);
export default function Page() {
  return <Hub group="resources" />;
}
