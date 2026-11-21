import { PageSkeleton } from "@/components/ui/page-skeleton";

// Shown instantly on every navigation inside the signed-in app while the next page loads.
export default function Loading() {
  return <PageSkeleton />;
}
