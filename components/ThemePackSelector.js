"use client";

export default function ThemePackSelector({ packs, selectedSlug, onSelect }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {packs.map((pack) => {
        const isSelected = selectedSlug === pack.slug;
        const isCustom = pack.isCustom;

        return (
          <button
            key={pack.slug}
            type="button"
            onClick={() => onSelect(pack.slug)}
            className={`group relative flex flex-col items-start rounded-2xl border p-5 text-left transition ${
              isSelected
                ? "border-orange-400 bg-orange-50 ring-2 ring-orange-400 dark:border-orange-500 dark:bg-orange-950/30 dark:ring-orange-500"
                : "border-zinc-200 bg-white hover:border-zinc-300 hover:shadow-md dark:border-zinc-700 dark:bg-zinc-900 dark:hover:border-zinc-600"
            }`}
          >
            <span className="text-3xl">{pack.emoji || "📚"}</span>
            <h3 className="mt-3 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
              {pack.theme_pack}
            </h3>
            {pack.description && (
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                {pack.description}
              </p>
            )}
            <div className="mt-3 flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-orange-600 dark:text-orange-400">
                {pack.vocabulary.length} cards
                {isCustom && (
                  <span className="rounded-full bg-violet-100 px-2 py-0.5 text-violet-700 dark:bg-violet-950 dark:text-violet-300">
                    Custom
                  </span>
                )}
              </span>
              {pack.progress && pack.progress.learntCount > 0 && (
                <span className="text-xs text-emerald-600 dark:text-emerald-400">
                  {pack.progress.percent}% done
                </span>
              )}
            </div>
            {pack.progress && pack.progress.total > 0 && (
              <div className="mt-2 h-1 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                <div
                  className="h-full rounded-full bg-emerald-400 transition-all"
                  style={{ width: `${pack.progress.percent}%` }}
                />
              </div>
            )}
            <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-orange-600 dark:text-orange-400 sm:opacity-0 sm:transition sm:group-hover:opacity-100">
              Study now →
            </span>
          </button>
        );
      })}
    </div>
  );
}
