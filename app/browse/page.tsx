import { Suspense } from "react";
import { BrowseCatalog } from "./browse-catalog";

export default function BrowsePage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-16 text-center text-muted-foreground sm:px-6">
          Loading catalog…
        </div>
      }
    >
      <BrowseCatalog />
    </Suspense>
  );
}
