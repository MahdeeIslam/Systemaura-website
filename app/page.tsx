import { Suspense } from "react";
import { Schema, seo } from "@/lib/seo";
import { Hero } from "@/components/sections/Hero";
import {
  Introduction,
  Process,
  Benefits,
} from "@/components/sections/Commercial";
import { Questions } from "@/components/sections/Questions";
import { Audit } from "@/components/sections/Audit";
import { IndustryList } from "@/components/sections/IndustryList";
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
      <Introduction />
      <Suspense fallback={null}>
        <WhatWeBuild />
      </Suspense>
      <IndustryList />
      <Suspense fallback={null}>
        <RoiCalculator />
      </Suspense>
      <Process />
      <Benefits />
      <Questions />
      <Suspense fallback={null}>
        <Audit />
      </Suspense>
      <StickyCta />
    </>
  );
}
