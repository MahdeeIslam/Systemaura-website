import { Schema, seo } from "@/lib/seo";
import { Hero } from "@/components/sections/Hero";
import { Workflow } from "@/components/sections/Workflow";
import { WhatWeDo } from "@/components/sections/WhatWeDo";
import { RoiCalculator } from "@/components/sections/RoiCalculator";
import { WhatWeBuild } from "@/components/sections/WhatWeBuild";
import { StickyCta } from "@/components/sections/StickyCta";

const info = [
  "/",
  "Custom Software & Business Automation Melbourne",
  "Systemaura Solutions builds custom software, websites and automated workflows in Melbourne to help Australian businesses reduce admin and track work.",
] as const;
export const metadata = seo(...info);
export default function HomePage() {
  return (
    <>
      <Schema path={info[0]} title={info[1]} description={info[2]} />
      <Hero />
      <Workflow />
      <WhatWeDo />
      <RoiCalculator />
      <WhatWeBuild />
      <StickyCta />
    </>
  );
}
