"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AUTH_STATE_CHANGE_EVENT, clearTokens, isAuthenticated } from "@/lib/auth";
import { CONFIG } from "@/lib/config";

export function AuthActions() {
  const router = useRouter();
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

  const handleSignOut = () => {
    clearTokens();
    router.replace(CONFIG.ROUTES.HOME);
  };

  return (
    <div className="sticky top-0 z-50 border-b border-[#e6e2d9] bg-[#fffefa]/95 px-5 py-2 backdrop-blur sm:px-8 lg:px-14">
      <div className="mx-auto flex max-w-[1440px] justify-end">
        {signedIn ? (
          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex h-8 items-center justify-center rounded-full border border-[#d9d7ca] px-4 text-xs font-medium text-[#34443a] transition hover:border-[#34443a] hover:bg-[#34443a] hover:text-[#fffefa]"
          >
            Sign out
          </button>
        ) : (
          <Link
            href={CONFIG.ROUTES.LOGIN}
            className="inline-flex h-8 items-center justify-center rounded-full border border-[#d9d7ca] px-4 text-xs font-medium text-[#34443a] transition hover:border-[#34443a] hover:bg-[#34443a] hover:text-[#fffefa]"
          >
            Sign in
          </Link>
        )}
      </div>
    </div>
  );
}
