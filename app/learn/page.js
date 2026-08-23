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

      <main className="flex-1 px-6 py-12 md:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="mb-3 inline-block rounded-full bg-orange-100 px-4 py-1 text-sm font-medium text-orange-700 dark:bg-orange-950 dark:text-orange-300">
              German for English speakers
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-zinc-900 md:text-5xl dark:text-zinc-50">
              Learn by theme
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
              Pick a scenario — At the Airport, At the Café, At the Hotel — and
              work through a stack of 20 cards. Tap to flip: German translation,
              pronunciation, and an example in English.
            </p>
          </div>

          <LearnPageClient />
        </div>
      </main>

      <Footer />
    </div>
  );
}
