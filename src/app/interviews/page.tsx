import type { Metadata } from "next";
import InterviewsView from "@/components/interviews/InterviewsView";
import { getDictionary } from "@/dictionary/server";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return { title: `${dict.nav.interviews} | ApplyFlow` };
}

export default function InterviewsPage() {
  return <InterviewsView />;
}
