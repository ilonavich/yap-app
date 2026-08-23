import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/80 bg-white/80 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-orange-400 to-rose-500 text-lg font-black text-white">
            Y
          </span>
          <span className="text-xl font-bold tracking-tight">yap</span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-zinc-600 md:flex dark:text-zinc-400">
          <Link
            href="/learn"
            className="transition hover:text-zinc-900 dark:hover:text-zinc-50"
          >
            Theme Packs
          </Link>
          <a
            href="/#how-it-works"
            className="transition hover:text-zinc-900 dark:hover:text-zinc-50"
          >
            How it works
          </a>
        </nav>

        <Link
          href="/learn"
          className="rounded-full bg-zinc-900 px-5 py-2 text-sm font-medium text-white transition hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          Get started
        </Link>
      </div>
    </header>
  );
}
