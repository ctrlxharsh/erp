import { useTranslations } from "next-intl";
import { Skeleton } from "./skeleton";

/** Placeholder shown while a page loads: title row, a row of tiles and a list. Announced once. */
export function PageSkeleton() {
  const t = useTranslations("nav");
  return (
    <div className="flex flex-col gap-6" role="status" aria-busy="true" aria-live="polite">
      <span className="sr-only">{t("loading")}</span>
      <div className="flex flex-col gap-2">
        <Skeleton className="h-9 w-56" />
        <Skeleton className="h-4 w-80 max-w-full" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[0, 1, 2, 3].map((n) => (
          <Skeleton key={n} className="h-28 rounded-xl" />
        ))}
      </div>
      <div className="flex flex-col gap-3">
        {[0, 1, 2, 3, 4].map((n) => (
          <Skeleton key={n} className="h-14 rounded-xl" />
        ))}
      </div>
    </div>
  );
}
