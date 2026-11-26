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
      router.replace(CONFIG.ROUTES.HOME);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "We could not sign you in. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(ellipse_at_85%_15%,rgba(195,167,123,0.12),transparent_38%)] px-4 py-6 sm:px-8 sm:py-10">
      <div className="pahivara-shell mx-auto grid min-h-[min(760px,calc(100vh-8rem))] max-w-6xl lg:grid-cols-[1.05fr_.95fr]">
        <section
          className="relative hidden min-h-[650px] flex-col justify-between overflow-hidden bg-[#34443a] p-10 text-white lg:flex xl:p-14"
          style={{
            backgroundImage:
              "radial-gradient(ellipse at 68% 28%,rgba(195,167,123,.22),transparent 42%),linear-gradient(145deg,#465543 0%,#34443a 58%,#253329 100%)",
          }}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 900 300"
            preserveAspectRatio="xMidYMax slice"
            className="absolute inset-x-0 bottom-0 h-[300px] w-full"
          >
            <path d="M0 275 130 252 245 238 340 226 450 40 565 222 665 235 770 250 900 267v33H0Z" fill="#d0b58a" opacity=".17" />
            <path d="M0 283 130 262 245 252 340 238 450 40 565 237 665 248 770 260 900 278v22H0Z" fill="#1e2b23" opacity=".66" />
            <path d="M0 280c150-18 205 20 345 1s210-13 305 1 152 6 250-4v22H0Z" fill="#18251d" opacity=".8" />
          </svg>
          <div>
            <Link href={CONFIG.ROUTES.HOME} className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/60 font-serif text-lg">P</span>
              <span>
                <span className="block font-serif text-xl tracking-[0.18em]">PAHIVARA</span>
                <span className="mt-1 block text-[9px] uppercase tracking-[0.27em] text-white/75">Bicol · The Gift of Rest</span>
              </span>
            </Link>
          </div>
          <div className="relative z-10 max-w-md">
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#e2d4bd]">Albay · Philippines</p>
            <h1 className="mt-4 font-serif text-5xl font-normal leading-[1.05] xl:text-6xl">
              Kumusta. Make room for rest.
            </h1>
            <p className="mt-5 max-w-sm text-sm leading-7 text-white/80">
              A Bicol-inspired home for considered stays, warm welcomes, and a slower rhythm beneath Mayon.
            </p>
          </div>
          <p className="relative z-10 text-[9px] uppercase tracking-[0.24em] text-white/65">A considered collection · Bicol, Philippines</p>
        </section>

        <section className="flex items-center justify-center px-5 py-10 sm:px-10 lg:px-12">
          <div className="w-full max-w-[390px]">
            <Link href={CONFIG.ROUTES.HOME} className="mb-12 inline-flex items-center gap-3 lg:hidden">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#34443a]/25 font-serif text-lg text-[#34443a]">P</span>
              <span>
                <span className="block font-serif text-lg tracking-[0.18em] text-[#303a31]">PAHIVARA</span>
                <span className="block text-[8px] uppercase tracking-[0.26em] text-[#77766e]">Bicol · Philippines</span>
              </span>
            </Link>

            <div className="mb-7 lg:hidden">
              <p className="text-[9px] font-semibold uppercase tracking-[0.27em] text-[#9d8058]">Albay · Bicol Region</p>
              <h1 className="mt-2 font-serif text-3xl font-normal tracking-[-0.02em] text-[#303a31]">A softer landing, beneath Mayon.</h1>
            </div>

            <Card className="gap-0 rounded-2xl border border-[#e6e2d9] bg-[#fffefa] px-6 py-7 shadow-[0_18px_50px_rgba(38,43,37,0.07)] sm:px-8 sm:py-9 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none">
              <CardHeader className="px-0 pb-7">
                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#9d8058]">Bicol · The Gift of Rest</p>
                <CardTitle className="mt-2 font-serif text-4xl font-normal tracking-[-0.02em] text-[#303a31]">Welcome back</CardTitle>
                <CardDescription className="mt-2 text-sm leading-6 text-[#77766e]">
                  Sign in to return to Pahivara home. Your Dashboard is there whenever you need it.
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
