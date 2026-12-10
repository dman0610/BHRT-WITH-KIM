import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import { findAHormoneProvider } from "@/lib/content/find-a-hormone-provider";
import ContentPageLayout from "@/components/sections/ContentPageLayout";

export const metadata: Metadata = pageMetadata({
  title: findAHormoneProvider.titleSegment,
  description: findAHormoneProvider.description,
  path: `/${findAHormoneProvider.slug}`,
});

export default function Page() {
  return <ContentPageLayout page={findAHormoneProvider} />;
}
