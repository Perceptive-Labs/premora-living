import type { Metadata } from "next";
import { Suspense } from "react";
import { Collections } from "@/components/Collections";

export const metadata: Metadata = {
  title: "Collections",
  description: "Wall clocks, vases, lighting, sculpture, mirrors, candlelight, botanicals and soft furnishings at Premora Living, Ahmedabad.",
};

export default function CollectionsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <Collections />
    </Suspense>
  );
}
