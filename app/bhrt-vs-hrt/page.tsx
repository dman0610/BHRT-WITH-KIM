import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import { bhrtVsHrt } from "@/lib/content/bhrt-vs-hrt";
import ContentPageLayout from "@/components/sections/ContentPageLayout";

export const metadata: Metadata = pageMetadata({
  title: bhrtVsHrt.titleSegment,
  description: bhrtVsHrt.description,
  path: `/${bhrtVsHrt.slug}`,
});

export default function Page() {
  return <ContentPageLayout page={bhrtVsHrt} />;
}
