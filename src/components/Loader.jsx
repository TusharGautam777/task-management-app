export function TaskCardSkeleton() {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 dark:border-slate-800 dark:bg-slate-800/60">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 space-y-2.5">
          <div className="h-4 w-3/5 animate-pulse rounded-md bg-slate-200 dark:bg-slate-700" />
          <div className="h-3 w-full animate-pulse rounded-md bg-slate-100 dark:bg-slate-700/70" />
          <div className="h-3 w-4/5 animate-pulse rounded-md bg-slate-100 dark:bg-slate-700/70" />
        </div>
        <div className="h-6 w-16 shrink-0 animate-pulse rounded-full bg-slate-100 dark:bg-slate-700" />
      </div>
      <div className="mt-5 h-1.5 w-full animate-pulse rounded-full bg-slate-100 dark:bg-slate-700" />
      <div className="mt-4 flex items-center justify-between">
        <div className="h-3 w-20 animate-pulse rounded-md bg-slate-100 dark:bg-slate-700" />
        <div className="flex gap-2">
          <div className="h-7 w-7 animate-pulse rounded-lg bg-slate-100 dark:bg-slate-700" />
          <div className="h-7 w-7 animate-pulse rounded-lg bg-slate-100 dark:bg-slate-700" />
        </div>
      </div>
    </div>
  );
}

export default function Loader({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <TaskCardSkeleton key={i} />
      ))}
    </div>
  );
}
