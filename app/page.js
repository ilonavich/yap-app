import Header from "../components/Header";
import Footer from "../components/Footer";
import HeroCards from "../components/HeroCards";

export default function Home() {
  return (
    <div className="flex min-h-full flex-col bg-zinc-50 dark:bg-zinc-950">
      <Header />

      <main className="flex-1">
        <section className="relative overflow-hidden px-4 py-16 sm:px-6 sm:py-20 md:py-28">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-orange-100 via-transparent to-transparent dark:from-orange-950/30" />

          <div className="relative mx-auto max-w-6xl text-center">
            <p className="mb-4 inline-block rounded-full bg-orange-100 px-4 py-1 text-sm font-medium text-orange-700 dark:bg-orange-950 dark:text-orange-300">
              Vocabulary training, reimagined
            </p>

            <h1 className="mx-auto max-w-3xl text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl md:text-6xl dark:text-zinc-50">
              Learn words that{" "}
              <span className="bg-gradient-to-r from-orange-500 to-rose-500 bg-clip-text text-transparent">
                actually stick
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-lg text-zinc-600 dark:text-zinc-400">
              YAP teaches German to English speakers through visual theme
              packs — real-world scenarios with flip cards you can practice
              anywhere. Tap a card to try it.
            </p>

            <div className="mt-12">
              <HeroCards />
            </div>

            <div
              id="get-started"
              className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
              <a
                href="/learn"
                className="rounded-full bg-gradient-to-r from-orange-500 to-rose-500 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-500/25 transition hover:opacity-90"
              >
                Start learning free
              </a>
              <a
                href="#how-it-works"
                className="rounded-full border border-zinc-300 px-8 py-3 text-sm font-semibold text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-900"
              >
                See how it works
              </a>
            </div>
          </div>
        </section>

        <section
          id="how-it-works"
          className="border-t border-zinc-200 bg-white px-4 py-16 sm:px-6 sm:py-20 dark:border-zinc-800 dark:bg-zinc-900"
        >
          <div className="mx-auto max-w-6xl">
            <h2 className="text-center text-3xl font-bold text-zinc-900 dark:text-zinc-50">
              How YAP works
            </h2>
            <div id="features" className="mt-12 grid gap-8 md:grid-cols-3">
              {[
                {
                  step: "01",
                  title: "Discover",
                  desc: "Curated word lists tailored to your level and goals.",
                },
                {
                  step: "02",
                  title: "Practice",
                  desc: "Flip cards, quiz yourself, and hear words in context.",
                },
                {
                  step: "03",
                  title: "Retain",
                  desc: "Spaced repetition brings words back right before you forget.",
                },
              ].map(({ step, title, desc }) => (
                <div
                  key={step}
                  className="rounded-2xl border border-zinc-200 p-8 dark:border-zinc-700"
                >
                  <span className="text-sm font-bold text-orange-500">
                    {step}
                  </span>
                  <h3 className="mt-2 text-xl font-semibold">{title}</h3>
                  <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
