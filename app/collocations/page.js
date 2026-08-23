import { Suspense } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import CollocationsPageClient from "../../components/collocations/CollocationsPageClient";

export const metadata = {
  title: "Collocations — YAP",
  description:
    "Train natural word combinations — gap-fill, translation, context, and free production.",
};

export default function CollocationsPage() {
  return (
    <div className="flex min-h-full flex-col bg-zinc-50 dark:bg-zinc-950">
      <Header />

      <main className="flex-1 px-4 py-10 sm:px-6 sm:py-12 md:py-16">
        <div className="mx-auto max-w-6xl">
          <Suspense
            fallback={
              <div className="flex min-h-[400px] items-center justify-center">
                <div className="h-8 w-8 animate-spin rounded-full border-2 border-violet-500 border-t-transparent" />
              </div>
            }
          >
            <CollocationsPageClient />
          </Suspense>
        </div>
      </main>

      <Footer />
    </div>
  );
}
