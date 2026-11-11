import { Skeleton } from "@/components/ui/skeleton";

export function AuthLoading() {
  return (
    <main className="min-h-screen px-4 py-6 sm:px-8 sm:py-10" aria-label="Loading authentication page">
      <div className="pahivara-shell mx-auto grid min-h-[min(760px,calc(100vh-3rem))] max-w-6xl lg:grid-cols-[1.05fr_.95fr]">
        <Skeleton className="hidden min-h-[650px] rounded-none lg:block" />
        <div className="flex items-center justify-center px-5 py-10 sm:px-10 lg:px-12">
          <div className="w-full max-w-[390px] space-y-6">
            <Skeleton className="h-11 w-40 rounded-full lg:hidden" />
            <Skeleton className="h-11 w-11 rounded-full" />
            <div className="space-y-3">
              <Skeleton className="h-3 w-36" />
              <Skeleton className="h-10 w-64 max-w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-4/5" />
            </div>
            <div className="space-y-5 pt-4">
              <Skeleton className="h-16 w-full rounded-lg" />
              <Skeleton className="h-16 w-full rounded-lg" />
              <Skeleton className="h-12 w-full rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
