"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuthGuard } from "@/hooks/useAuthGuard";
import { clearTokens } from "@/lib/auth";
import { CONFIG } from "@/lib/config";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardPage() {
  const router = useRouter();
  const { isChecking } = useAuthGuard({ requireAuth: true });

  if (isChecking) {
    return (
      <main className="min-h-screen px-4 py-6 sm:px-8 sm:py-10" aria-label="Loading your dashboard">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center justify-between border-b border-[#e6e2d9] pb-5">
            <div className="flex items-center gap-3">
              <Skeleton className="h-10 w-10 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-2 w-24" />
              </div>
            </div>
            <Skeleton className="h-10 w-24 rounded-full" />
          </div>
          <div className="mt-10 space-y-3">
            <Skeleton className="h-3 w-28" />
            <Skeleton className="h-10 w-72 max-w-full" />
            <Skeleton className="h-4 w-80 max-w-full" />
          </div>
          <div className="mt-9 grid gap-5 md:grid-cols-[1.25fr_.75fr]">
            <Skeleton className="h-[350px] rounded-xl" />
            <Skeleton className="h-[350px] rounded-xl" />
          </div>
        </div>
      </main>
    );
  }

  const handleLogout = () => {
    clearTokens();
    router.replace(CONFIG.ROUTES.LOGIN);
  };

  return (
    <main className="min-h-screen px-4 py-6 sm:px-8 sm:py-10">
      <div className="mx-auto max-w-6xl">
        <header className="flex items-center justify-between border-b border-[#e6e2d9] pb-5">
          <Link href={CONFIG.ROUTES.HOME} className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#34443a]/25 font-serif text-lg text-[#34443a]">P</span>
            <span>
              <span className="block font-serif text-xl tracking-[0.18em] text-[#303a31]">PAHIVARA</span>
              <span className="mt-1 block text-[9px] uppercase tracking-[0.25em] text-[#77766e]">The Gift of Rest</span>
            </span>
          </Link>
          <Button variant="outline" onClick={handleLogout} className="h-10 rounded-full border-[#d9d7ce] bg-transparent px-4 text-xs text-[#4c514a] hover:bg-[#eeece4]">
            Sign out
          </Button>
        </header>

        <section className="mt-10">
          <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#9d8058]">Your Pahivara</p>
          <h1 className="mt-3 font-serif text-4xl font-normal tracking-[-0.025em] text-[#303a31] sm:text-5xl">A little space for you.</h1>
          <p className="mt-3 text-sm text-[#77766e]">Your stays and saved moments will find a home here.</p>
        </section>

        <section className="mt-9 grid gap-5 md:grid-cols-[1.25fr_.75fr]">
          <Card className="pahivara-card bg-[#fffefa] py-0 shadow-[0_12px_42px_rgba(38,43,37,.05)]">
            <div className="relative min-h-[300px] bg-[#4b574a] bg-cover bg-center sm:min-h-[350px]" style={{ backgroundImage: "linear-gradient(90deg,rgba(24,33,26,.63),rgba(24,33,26,.08)),url('https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1400&q=85')" }}>
              <div className="absolute inset-y-0 left-0 flex max-w-lg flex-col justify-center p-7 text-white sm:p-10">
                <p className="text-[9px] uppercase tracking-[0.26em] text-[#e2d4bd]">Make time for stillness</p>
                <h2 className="mt-4 font-serif text-4xl font-normal leading-tight sm:text-5xl">Your next somewhere is waiting.</h2>
                <Link href={`${CONFIG.ROUTES.HOME}#stays`} className="mt-7 inline-flex w-fit items-center text-xs font-medium uppercase tracking-[0.15em] text-white">
                  Discover the collection
                </Link>
              </div>
            </div>
          </Card>

          <Card className="pahivara-card flex min-h-[300px] flex-col justify-between bg-[#eeece4] py-0 shadow-[0_12px_42px_rgba(38,43,37,.05)] sm:min-h-[350px]">
            <CardContent className="flex h-full flex-col p-7 sm:p-8">
              <div className="mt-auto">
                <p className="text-[9px] uppercase tracking-[0.23em] text-[#8b775b]">Your stays</p>
                <h2 className="mt-3 font-serif text-3xl font-normal text-[#303a31]">No plans on the calendar.</h2>
                <p className="mt-3 text-sm leading-6 text-[#707168]">When you are ready, find a place that feels like a deep breath.</p>
                <Link href={`${CONFIG.ROUTES.HOME}#stays`} className="mt-6 inline-flex items-center text-xs font-semibold uppercase tracking-[0.15em] text-[#34443a] hover:text-[#9d8058]">
                  Find a stay
                </Link>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mt-12 border-t border-[#e6e2d9] py-8">
          <div>
            <h2 className="font-serif text-2xl text-[#303a31]">A note on the way</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#77766e]">
              The best itineraries leave a little room for the unexpected. Explore our collection and start with the feeling you want to bring home.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
