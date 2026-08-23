import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-10 sm:flex-row sm:px-6 sm:py-12">
        <div className="text-center sm:text-left">
          <p className="text-lg font-bold">yap</p>
          <p className="mt-1 text-sm text-zinc-500">
            Vocabulary training that sticks.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm text-zinc-500">
          <Link
            href="/legal#datenschutz"
            className="hover:text-zinc-900 dark:hover:text-zinc-300"
          >
            Privacy
          </Link>
          <Link
            href="/legal#nutzungsbedingungen"
            className="hover:text-zinc-900 dark:hover:text-zinc-300"
          >
            Terms
          </Link>
          <Link
            href="/legal#impressum"
            className="hover:text-zinc-900 dark:hover:text-zinc-300"
          >
            Impressum
          </Link>
        </div>

        <p className="text-sm text-zinc-400" suppressHydrationWarning>
          &copy; {new Date().getFullYear()} yap. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
