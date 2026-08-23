import { Suspense } from "react";
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import CollocationsPageClient from "../../../components/collocations/CollocationsPageClient";

export async function generateMetadata({ params }) {
  const { word } = await params;
  return {
    title: `${word} — Collocations — YAP`,
    description: `Natural collocations with "${word}" — recall and production practice.`,
  };
}

export default async function CollocationWordPage({ params }) {
  const { word } = await params;

  return (
    <div className="flex min-h-full flex-col bg-zinc-50 dark:bg-zinc-950">
      <Header />

      <main className="flex-1 px-4 py-10 sm:px-6 sm:py-12 md:py-16">
        <div className="mx-auto max-w-4xl">
          <Suspense
            fallback={
              <div className="flex min-h-[400px] items-center justify-center">
                <div className="h-8 w-8 animate-spin rounded-full border-2 border-violet-500 border-t-transparent" />
              </div>
            }
          >
            <CollocationsPageClient initialWordId={word} />
          </Suspense>
        </div>
      </main>

      <Footer />
    </div>
  );
}
