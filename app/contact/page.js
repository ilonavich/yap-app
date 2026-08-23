import Header from "../../components/Header";
import Footer from "../../components/Footer";
import ContactForm from "../../components/ContactForm";

export const metadata = {
  title: "Kontakt — YAP",
  description: "Kontaktieren Sie YAP — Fragen, Feedback und Datenschutzanfragen.",
};

export default function ContactPage() {
  return (
    <div className="flex min-h-full flex-col bg-zinc-50 dark:bg-zinc-950">
      <Header />

      <main className="flex-1 px-4 py-10 sm:px-6 sm:py-12 md:py-16">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <p className="text-sm font-medium text-orange-600 dark:text-orange-400">
              Kontakt
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl dark:text-zinc-50">
              Schreiben Sie uns
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-zinc-600 dark:text-zinc-400">
              Fragen zu YAP, Feedback oder Datenschutz — nutzen Sie das Formular.
              Wir melden uns so schnell wie möglich.
            </p>
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <div className="rounded-2xl border border-zinc-200 bg-white p-6 md:p-8 dark:border-zinc-800 dark:bg-zinc-900">
                <ContactForm />
              </div>
            </div>

            <aside className="lg:col-span-2">
              <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
                <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                  Ansprechpartnerin
                </h2>
                <div className="mt-4 space-y-1 text-zinc-700 dark:text-zinc-300">
                  <p className="font-medium">Ilona Vichnevskaia</p>
                  <p>13086 Berlin</p>
                  <p>Deutschland</p>
                </div>
                <p className="mt-6 text-sm text-zinc-500 dark:text-zinc-400">
                  Für datenschutzrechtliche Anfragen geben Sie bitte den Betreff
                  „Datenschutz YAP“ an.
                </p>
                <a
                  href="/legal#datenschutz"
                  className="mt-4 inline-block text-sm font-medium text-orange-600 hover:text-orange-500 dark:text-orange-400"
                >
                  Datenschutzerklärung →
                </a>
              </div>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
