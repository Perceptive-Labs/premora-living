import type { Metadata } from "next";
import { ShortlistView } from "@/components/ShortlistView";

export const metadata: Metadata = { title: "Your Shortlist", robots: { index: false } };

export default function ShortlistPage() {
  return <ShortlistView />;
}
