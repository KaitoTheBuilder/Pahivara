"use client";

import Link from "next/link";
import { ArrowLeft, CreditCard, Mail, ShieldAlert } from "lucide-react";
import { AuthLoading } from "@/components/auth-loading";
import { useAuthGuard } from "@/hooks/useAuthGuard";
import { CONFIG } from "@/lib/config";

export default function BookingPaymentsPage() {
  const { isChecking } = useAuthGuard({ requireAuth: true });

  if (isChecking) return <AuthLoading />;

  return (
    <main className="min-h-screen bg-[#f7f5ef] px-5 py-8 text-[#303a31] sm:px-8 sm:py-12">
      <div className="mx-auto max-w-5xl">
        <header className="mb-9 flex items-center justify-between border-b border-[#e6e2d9] pb-5">
          <Link href={CONFIG.ROUTES.DASHBOARD} className="inline-flex items-center gap-2 text-sm text-[#62675d] hover:text-[#34443a]">
            <ArrowLeft className="h-4 w-4" />
            Dashboard
          </Link>
          <Link href={CONFIG.ROUTES.HOME} className="font-serif text-sm tracking-[0.17em] text-[#34443a]">
            PAHIVARA
          </Link>
        </header>

        <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9d8058]">Operations</p>
        <h1 className="mt-3 font-serif text-4xl font-normal tracking-[-0.03em] sm:text-5xl">Bookings &amp; payments</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-[#77766e]">
          Reservation and payment management will appear here once the backend exposes safe, working reservation and payment records.
        </p>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <section className="rounded-xl border border-[#e6e2d9] bg-[#fffefa] p-6 shadow-[0_8px_32px_rgba(38,43,37,0.045)] sm:p-8">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f0eee7] text-[#667768]">
              <ShieldAlert className="h-5 w-5" strokeWidth={1.6} />
            </div>
            <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9d8058]">Reservation system</p>
            <h2 className="mt-2 font-serif text-2xl">Online booking is not active</h2>
            <p className="mt-3 text-sm leading-6 text-[#707168]">
              The current <code className="rounded bg-[#f0eee7] px-1.5 py-0.5 text-xs">POST /bookings</code> endpoint accepts a username and password and writes account-like data, not a reservation. The list endpoint also returns account-shaped records. This page intentionally avoids calling it so guest credentials can’t be mistaken for booking data.
            </p>
            <div className="mt-5 border-t border-[#eeebe4] pt-4">
              <p className="text-xs font-medium text-[#464b43]">To enable reservations, the API needs booking fields such as:</p>
              <p className="mt-2 text-xs leading-5 text-[#77766e]">room, guest, check-in/out dates, guest count, total price, and reservation status.</p>
            </div>
            <a href={`mailto:${CONFIG.CONTACT_EMAIL}?subject=Room%20inquiry`} className="mt-6 inline-flex h-10 items-center gap-2 rounded-full bg-[#34443a] px-4 text-xs font-medium text-white transition hover:bg-[#26372d]">
              <Mail className="h-4 w-4" />
              Email about a room
            </a>
          </section>

          <section className="rounded-xl border border-[#e6e2d9] bg-[#fffefa] p-6 shadow-[0_8px_32px_rgba(38,43,37,0.045)] sm:p-8">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f0eee7] text-[#667768]">
              <CreditCard className="h-5 w-5" strokeWidth={1.6} />
            </div>
            <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9d8058]">Payment tracking</p>
            <h2 className="mt-2 font-serif text-2xl">Payment records are not connected</h2>
            <p className="mt-3 text-sm leading-6 text-[#707168]">
              The current payment controller calls service methods that throw “Method not implemented”, and its read service returns user records rather than payments. No payment endpoint is called from this frontend.
            </p>
            <div className="mt-5 border-t border-[#eeebe4] pt-4">
              <p className="text-xs font-medium text-[#464b43]">Payment processing should only be added with a confirmed API contract.</p>
              <p className="mt-2 text-xs leading-5 text-[#77766e]">It should define payment IDs, reservation links, amount, currency, status, timestamps, and a secure provider flow.</p>
            </div>
            <p className="mt-6 rounded-lg bg-[#f7f5ef] px-4 py-3 text-xs leading-5 text-[#77766e]">
              This status screen is informational; it does not initiate charges or create payment records.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
