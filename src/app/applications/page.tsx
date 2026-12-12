import type { Metadata } from "next";

import ApplicationsView from "@/components/application/ApplicationsView";
import { getDictionary } from "@/dictionary/server";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return { title: `${dict.nav.applications} | ApplyFlow` };
}

export default function ApplicationsPage() {
  return <ApplicationsView />;
}

