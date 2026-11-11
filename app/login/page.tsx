"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuthGuard } from "@/hooks/useAuthGuard";
import { AuthLoading } from "@/components/auth-loading";
import { apiClient } from "@/lib/api";
import { setTokens } from "@/lib/auth";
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

interface LoginResponse {
  accessToken?: string;
  refreshToken?: string;
}

export default function LoginPage() {
  const router = useRouter();
  const { isChecking } = useAuthGuard({ requireAuth: false });
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (isChecking) return <AuthLoading />;

  const handleLogin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await apiClient<LoginResponse>("/auth/login", {
        method: "POST",
        body: JSON.stringify({ username, password }),
      });

      if (typeof data?.accessToken !== "string" || !data.accessToken.trim()) {
        throw new Error("The sign-in response was incomplete. Please try again.");
      }

      setTokens(data.accessToken.trim(), data.refreshToken);
      router.replace(CONFIG.ROUTES.DASHBOARD);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "We could not sign you in. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen px-4 py-6 sm:px-8 sm:py-10">
      <div className="pahivara-shell mx-auto grid min-h-[min(760px,calc(100vh-3rem))] max-w-6xl lg:grid-cols-[1.05fr_.95fr]">
        <section
          className="relative hidden min-h-[650px] flex-col justify-between bg-cover bg-center p-10 text-white lg:flex xl:p-14"
          style={{
            backgroundImage:
              "linear-gradient(180deg,rgba(26,35,28,.32),rgba(26,35,28,.64)),url('https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1400&q=85')",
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
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#e2d4bd]">A softer way to travel</p>
            <h1 className="mt-4 font-serif text-5xl font-normal leading-[1.05] xl:text-6xl">
              Come back to what matters.
            </h1>
            <p className="mt-5 max-w-sm text-sm leading-7 text-white/80">
              Thoughtfully chosen places for a slower pace, warmer welcomes, and the rest you deserve.
            </p>
          </div>
          <p className="text-[9px] uppercase tracking-[0.24em] text-white/65">A considered collection · Since 2026</p>
        </section>

        <section className="flex items-center justify-center px-5 py-10 sm:px-10 lg:px-12">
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
                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#9d8058]">Your next pause awaits</p>
                <CardTitle className="mt-2 font-serif text-4xl font-normal tracking-[-0.02em] text-[#303a31]">Welcome back</CardTitle>
                <CardDescription className="mt-2 text-sm leading-6 text-[#77766e]">
                  Sign in to manage your stays and discover somewhere new.
                </CardDescription>
              </CardHeader>

              <form onSubmit={handleLogin} aria-busy={loading}>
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
                      placeholder="Your username"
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
                      autoComplete="current-password"
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      placeholder="Your password"
                      required
                      className="h-12 rounded-lg border-[#dedbd2] bg-[#fffefa] px-4 shadow-none focus-visible:border-[#758878] focus-visible:ring-[#758878]/20"
                    />
                  </div>
                </CardContent>
                <CardFooter className="mt-7 flex flex-col gap-5 border-0 bg-transparent p-0">
                  <Button type="submit" className="h-12 w-full rounded-full bg-[#34443a] text-xs font-medium uppercase tracking-[0.13em] text-[#fffefa] hover:bg-[#26372d]" disabled={loading}>
                    {loading ? "Signing in..." : "Sign in"}
                  </Button>
                  <p className="text-center text-sm text-[#77766e]">
                    New to Pahivara?{" "}
                    <Link href={CONFIG.ROUTES.REGISTER} className="font-medium text-[#34443a] underline-offset-4 hover:underline">
                      Create an account
                    </Link>
                  </p>
                </CardFooter>
              </form>
            </Card>
            <p className="mt-10 text-center text-[10px] leading-5 text-[#89877f]">
              By continuing, you agree to our terms and privacy policy.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
