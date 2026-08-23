import { Suspense } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import LearnPageClient from "../../components/LearnPageClient";

export const metadata = {
  title: "Learn — YAP",
  description: "Practice German vocabulary with visual theme packs and custom flashcards.",
};

export default function LearnPage() {
  return (
    <div className="flex min-h-full flex-col bg-zinc-50 dark:bg-zinc-950">
      <Header />

      <main className="flex-1 px-4 py-10 sm:px-6 sm:py-12 md:py-16">
        <div className="mx-auto max-w-6xl">
          <Suspense
            fallback={
              <div className="flex min-h-[400px] items-center justify-center">
                <div className="h-8 w-8 animate-spin rounded-full border-2 border-orange-500 border-t-transparent" />
              </div>
            }
          >
            <LearnPageClient />
          </Suspense>
        </div>
      </main>

      <Footer />
    </div>
  );
}
