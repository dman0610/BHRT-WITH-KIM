import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import { bhrtCostUtah } from "@/lib/content/bhrt-cost-utah";
import ContentPageLayout from "@/components/sections/ContentPageLayout";

export const metadata: Metadata = pageMetadata({
  title: bhrtCostUtah.titleSegment,
  description: bhrtCostUtah.description,
  path: `/${bhrtCostUtah.slug}`,
});

export default function BhrtCostUtahPage() {
  return <ContentPageLayout page={bhrtCostUtah} />;
}
