"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuthGuard } from "@/hooks/useAuthGuard";
import { AuthLoading } from "@/components/auth-loading";
import { apiClient } from "@/lib/api";
import { CONFIG } from "@/lib/config";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function RegisterPage() {
  const router = useRouter();
  const { isChecking } = useAuthGuard({ requireAuth: false });
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (isChecking) return <AuthLoading />;

  const handleRegister = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      await apiClient("/auth/register", {
        method: "POST",
        body: JSON.stringify({ username, password }),
      });

      router.replace(CONFIG.ROUTES.LOGIN);
    } catch (err) {
      setError(err instanceof Error ? err.message : "We could not create your account. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen px-4 py-6 sm:px-8 sm:py-10">
      <div className="pahivara-shell mx-auto grid min-h-[min(760px,calc(100vh-3rem))] max-w-6xl lg:grid-cols-[1.05fr_.95fr]">
        <section className="order-2 flex items-center justify-center px-5 py-10 sm:px-10 lg:order-1 lg:px-12">
          <div className="w-full max-w-[390px]">
            <Link href={CONFIG.ROUTES.HOME} className="mb-12 inline-flex items-center gap-3 lg:hidden">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#34443a]/25 font-serif text-lg text-[#34443a]">P</span>
              <span>
                <span className="block font-serif text-lg tracking-[0.18em] text-[#303a31]">PAHIVARA</span>
                <span className="block text-[8px] uppercase tracking-[0.26em] text-[#77766e]">The Gift of Rest</span>
              </span>
            </Link>

            <Card className="gap-0 border-0 bg-transparent py-0 shadow-none">
              <CardHeader className="px-0 pb-7">
                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#9d8058]">A little more room to breathe</p>
                <CardTitle className="mt-2 font-serif text-4xl font-normal tracking-[-0.02em] text-[#303a31]">Join Pahivara</CardTitle>
                <CardDescription className="mt-2 text-sm leading-6 text-[#77766e]">
                  Create an account and begin planning a stay made for slowing down.
                </CardDescription>
              </CardHeader>

              <form onSubmit={handleRegister} aria-busy={loading}>
                <CardContent className="space-y-5 px-0">
                  {error && (
                    <div role="alert" aria-live="polite" className="rounded-lg border border-[#eac9c2] bg-[#fff7f4] px-4 py-3 text-sm text-[#8d4c40]">
                      {error}
                    </div>
                  )}
                  <div className="space-y-2">
                    <Label htmlFor="username" className="text-xs font-medium text-[#464b43]">Username</Label>
                    <Input
                      id="username"
                      name="username"
                      type="text"
                      autoComplete="username"
                      value={username}
                      onChange={(event) => setUsername(event.target.value)}
                      placeholder="Choose a username"
                      required
                      className="h-12 rounded-lg border-[#dedbd2] bg-[#fffefa] px-4 shadow-none focus-visible:border-[#758878] focus-visible:ring-[#758878]/20"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password" className="text-xs font-medium text-[#464b43]">Password</Label>
                    <Input
                      id="password"
                      name="password"
                      type="password"
                      autoComplete="new-password"
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      placeholder="Create a password"
                      required
                      className="h-12 rounded-lg border-[#dedbd2] bg-[#fffefa] px-4 shadow-none focus-visible:border-[#758878] focus-visible:ring-[#758878]/20"
                    />
                  </div>
                </CardContent>
                <CardFooter className="mt-7 flex flex-col gap-5 border-0 bg-transparent p-0">
                  <Button type="submit" className="h-12 w-full rounded-full bg-[#34443a] text-xs font-medium uppercase tracking-[0.13em] text-[#fffefa] hover:bg-[#26372d]" disabled={loading}>
                    {loading ? "Creating account..." : "Create account"}
                  </Button>
                  <p className="text-center text-sm text-[#77766e]">
                    Already a member?{" "}
                    <Link href={CONFIG.ROUTES.LOGIN} className="font-medium text-[#34443a] underline-offset-4 hover:underline">
                      Sign in
                    </Link>
                  </p>
                </CardFooter>
              </form>
            </Card>
            <p className="mt-10 text-center text-[10px] leading-5 text-[#89877f]">
              Thoughtful stays, with the details in good hands.
            </p>
          </div>
        </section>

        <section
          className="relative order-1 hidden min-h-[650px] flex-col justify-between bg-cover bg-center p-10 text-white lg:order-2 lg:flex xl:p-14"
          style={{
            backgroundImage:
              "linear-gradient(180deg,rgba(26,35,28,.26),rgba(26,35,28,.66)),url('https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1400&q=85')",
          }}
        >
          <div>
            <Link href={CONFIG.ROUTES.HOME} className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/60 font-serif text-lg">P</span>
              <span>
                <span className="block font-serif text-xl tracking-[0.18em]">PAHIVARA</span>
                <span className="mt-1 block text-[9px] uppercase tracking-[0.27em] text-white/75">The Gift of Rest</span>
              </span>
            </Link>
          </div>
          <div className="max-w-md">
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#e2d4bd]">Your time, returned</p>
            <h1 className="mt-4 font-serif text-5xl font-normal leading-[1.05] xl:text-6xl">
              Somewhere between away and at home.
            </h1>
            <p className="mt-5 max-w-sm text-sm leading-7 text-white/80">
              A warm welcome, the thoughtful details, and the freedom to let the day unfold.
            </p>
          </div>
          <p className="text-[9px] uppercase tracking-[0.24em] text-white/65">A considered collection · Since 2026</p>
        </section>
      </div>
    </main>
  );
}
