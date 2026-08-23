export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 py-12 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="text-lg font-bold">yap</p>
          <p className="mt-1 text-sm text-zinc-500">
            Vocabulary training that sticks.
          </p>
        </div>

        <div className="flex gap-8 text-sm text-zinc-500">
          <a href="#" className="hover:text-zinc-900 dark:hover:text-zinc-300">
            Privacy
          </a>
          <a href="#" className="hover:text-zinc-900 dark:hover:text-zinc-300">
            Terms
          </a>
          <a href="#" className="hover:text-zinc-900 dark:hover:text-zinc-300">
            Contact
          </a>
        </div>

        <p className="text-sm text-zinc-400">
          &copy; {new Date().getFullYear()} yap. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
