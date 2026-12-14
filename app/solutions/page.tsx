import { Hub } from "@/components/GuidePage";
import { hubs } from "@/lib/guides";
import { seo } from "@/lib/seo";
export const metadata = seo(
  "/solutions",
  ...(hubs.solutions as [string, string]),
);
export default function Page() {
  return <Hub group="solutions" />;
}
