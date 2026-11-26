"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { LayoutDashboard } from "lucide-react";
import { CONFIG } from "@/lib/config";
import { AUTH_STATE_CHANGE_EVENT, isAuthenticated } from "@/lib/auth";

export function SiteHeader() {
  const [signedIn, setSignedIn] = useState(false);

  useEffect(() => {
    const updateAuthState = () => setSignedIn(isAuthenticated());
    updateAuthState();
    window.addEventListener("storage", updateAuthState);
    window.addEventListener(AUTH_STATE_CHANGE_EVENT, updateAuthState);
    return () => {
      window.removeEventListener("storage", updateAuthState);
      window.removeEventListener(AUTH_STATE_CHANGE_EVENT, updateAuthState);
    };
  }, []);

  return (
    <header className="relative z-10 mx-auto flex max-w-[1440px] items-center justify-between px-5 py-5 sm:px-8 lg:px-14">
      <Link href={CONFIG.ROUTES.HOME} aria-label="Pahivara home" className="group flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#34443a]/25 font-serif text-lg text-[#34443a] transition group-hover:bg-[#34443a] group-hover:text-[#fffefa]">
          P
        </span>
        <span>
          <span className="block font-serif text-xl leading-none tracking-[0.19em] text-[#303a31]">PAHIVARA</span>
          <span className="mt-1 block text-[9px] uppercase tracking-[0.29em] text-[#77766e]">The Gift of Rest</span>
        </span>
      </Link>

      <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
        <a href="#stays" className="text-sm text-[#4c514a] transition hover:text-[#a48559]">Stays</a>
        <Link href={CONFIG.ROUTES.ROOMS} className="text-sm text-[#4c514a] transition hover:text-[#a48559]">Rooms</Link>
        <a href="#philosophy" className="text-sm text-[#4c514a] transition hover:text-[#a48559]">Our philosophy</a>
        <a href="#questions" className="text-sm text-[#4c514a] transition hover:text-[#a48559]">FAQs</a>
      </nav>

      <div className="flex items-center gap-2 sm:gap-4">
        {signedIn && (
          <Link
            href={CONFIG.ROUTES.DASHBOARD}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-[#d9d7ca] bg-[#fffefa]/70 px-3 text-xs font-medium text-[#34443a] transition hover:border-[#34443a] hover:bg-[#34443a] hover:text-[#fffefa] sm:px-4"
          >
            <LayoutDashboard className="h-3.5 w-3.5" />
            <span>Dashboard</span>
          </Link>
        )}
        <Link
          href={signedIn ? CONFIG.ROUTES.ROOMS : CONFIG.ROUTES.REGISTER}
          className="inline-flex h-10 items-center rounded-full bg-[#34443a] px-4 text-[11px] font-medium tracking-wide text-[#fffefa] transition hover:bg-[#26372d] sm:px-5 sm:text-xs"
        >
          {signedIn ? (
            <>
              <span className="sm:hidden">Rooms</span>
              <span className="hidden sm:inline">Browse rooms</span>
            </>
          ) : "Join us"}
        </Link>
      </div>
    </header>
  );
}
