import Link from "next/link";
import { CONFIG } from "@/lib/config";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <main>
      <div className="bg-[#34443a] px-4 py-2 text-center text-[10px] font-medium uppercase tracking-[0.2em] text-[#f8f6f1] sm:text-xs">
        Bicol, Philippines <span className="mx-2 text-[#c3a77b]">—</span> A quieter kind of escape
      </div>

      <SiteHeader />

      <section className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14" aria-labelledby="hero-title">
        <div
          className="pahivara-media relative flex min-h-[570px] items-end bg-[#50584e] sm:min-h-[640px] lg:min-h-[700px]"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(20,27,22,.58) 0%, rgba(20,27,22,.24) 48%, rgba(20,27,22,.03) 100%), linear-gradient(0deg, rgba(15,20,16,.22), transparent 55%), url('https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=2200&q=90')",
          }}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 520 260"
            className="pointer-events-none absolute bottom-0 right-[4%] hidden h-[38%] w-[42%] text-[#e2d4bd]/55 lg:block"
          >
            <path d="M12 245 118 226 184 214 260 30 339 214 414 230 508 244v16H12Z" fill="currentColor" opacity=".28" />
            <path d="M0 250c83-15 145-8 221 1 77 9 123-8 184-4s83 5 115-2v15H0Z" fill="#19231c" opacity=".72" />
            <path d="M260 30 286 95 270 88 260 30 248 91 233 100Z" fill="#fffefa" opacity=".38" />
          </svg>
          <div className="relative z-[1] max-w-3xl px-7 pb-20 pt-24 text-[#fffefa] sm:px-12 sm:pb-24 lg:px-20 lg:pb-28">
            <p className="mb-5 text-[10px] font-medium uppercase tracking-[0.32em] text-[#e2d4bd] sm:text-xs">
              A Bicol welcome, rooted in place
            </p>
            <h1 id="hero-title" className="max-w-2xl font-serif text-6xl font-normal leading-[0.97] tracking-[-0.035em] sm:text-7xl lg:text-[92px]">
              Find your quiet,<br />beneath <em className="font-normal text-[#e2d4bd]">Mayon.</em>
            </h1>
            <p className="mt-6 max-w-md text-sm leading-7 text-white/85 sm:text-base">
              A thoughtful home base for Albay mornings, warm local hospitality, and a slower way to discover the Bicol region.
            </p>
            <Link href={CONFIG.ROUTES.ROOMS} className="mt-9 inline-flex items-center border-b border-[#e2d4bd]/70 pb-2 text-xs font-medium uppercase tracking-[0.19em] text-white transition hover:border-white">
              Find your somewhere
            </Link>
          </div>
          <div className="absolute bottom-8 right-8 hidden items-center gap-3 text-[10px] uppercase tracking-[0.22em] text-white/75 lg:flex">
            <span className="h-px w-9 bg-white/70" /> 01 / 03
          </div>
        </div>

        <div className="relative z-[2] mx-auto -mt-7 flex max-w-5xl flex-col gap-4 rounded-xl border border-[#e6e1d8] bg-[#fffefa] p-5 shadow-[0_20px_60px_rgba(38,43,37,.11)] sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#9d8058]">Albay · Bicol Region</p>
            <p className="mt-1 font-serif text-xl text-[#303a31]">A considered stay, close to what makes Bicol special.</p>
            <p className="mt-1 text-xs text-[#77766e]">Live room status and nightly rates from our inventory. Sign in to browse.</p>
          </div>
          <Link href={CONFIG.ROUTES.ROOMS} className="inline-flex h-11 shrink-0 items-center justify-center rounded-full bg-[#34443a] px-6 text-xs font-medium uppercase tracking-[0.12em] text-[#fffefa] transition hover:bg-[#26372d]">
            Browse rooms
          </Link>
        </div>

        <div className="mx-auto flex max-w-5xl flex-col gap-3 px-2 pb-8 pt-5 text-[10px] uppercase tracking-[0.15em] text-[#77766e] sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <span>Small collection. Exceptional care.</span>
          <span>Personally selected, always</span>
        </div>
      </section>

      <section id="stays" className="mx-auto max-w-[1440px] px-5 pb-24 pt-12 sm:px-8 lg:px-14 lg:pb-32">
        <div className="grid gap-8 rounded-xl bg-[#eeece4] p-7 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center lg:px-14 lg:py-12">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9d8058]">A slower sort of stay</p>
            <h2 className="mt-3 font-serif text-3xl font-normal tracking-[-0.025em] text-[#303a31] sm:text-4xl">
              Find a little more room to breathe.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-[#707168]">
              Explore our Bicol-inspired collection and browse the rooms currently listed in the live inventory.
            </p>
          </div>
          <Link href={CONFIG.ROUTES.ROOMS} className="inline-flex h-11 w-fit items-center rounded-full border border-[#34443a]/30 px-6 text-xs font-medium uppercase tracking-[0.12em] text-[#34443a] transition hover:bg-[#34443a] hover:text-white">
            Explore rooms
          </Link>
        </div>
      </section>

      <section id="philosophy" className="bg-[#eeece4]">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-20 lg:px-14 lg:py-24">
          <div className="pahivara-media relative min-h-[340px] bg-[#a59a87] sm:min-h-[440px]" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1400&q=85')" }} role="img" aria-label="A quiet, sunlit hotel room surrounded by nature">
            <div className="absolute inset-0 bg-gradient-to-t from-[#171b17]/25 to-transparent" />
            <p className="absolute bottom-5 left-6 text-[9px] uppercase tracking-[0.25em] text-white">Time, given back to you</p>
          </div>
          <div className="max-w-xl py-3 lg:py-10">
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9d8058]">A different kind of luxury</p>
            <h2 className="mt-4 font-serif text-4xl font-normal leading-tight tracking-[-0.025em] text-[#303a31] sm:text-5xl">
              Nothing to prove.<br />Nowhere else to be.
            </h2>
            <p className="mt-6 text-sm leading-7 text-[#676a61]">
              Inspired by Mayon’s quiet strength and the warmth of Filipino hospitality, Pahivara is a place to slow down, reconnect, and experience Albay at your own pace.
            </p>
            <Link href={CONFIG.ROUTES.REGISTER} className="mt-8 inline-flex items-center border-b border-[#34443a]/35 pb-2 text-xs font-medium uppercase tracking-[0.17em] text-[#34443a] transition hover:border-[#9d8058] hover:text-[#9d8058]">
              Get to know us
            </Link>
          </div>
        </div>
      </section>

      <section id="questions" className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-14 lg:py-24">
        <div className="mb-10 max-w-2xl">
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9d8058]">A few helpful details</p>
          <h2 className="mt-3 font-serif text-4xl font-normal tracking-[-0.025em] text-[#303a31] sm:text-5xl">Before you settle in.</h2>
        </div>
        <div className="grid gap-10 lg:grid-cols-[1.2fr_.8fr]">
          <div className="divide-y divide-[#e6e2d9] border-y border-[#e6e2d9]">
            <article className="py-5">
              <h3 className="font-serif text-xl text-[#303a31]">Can I reserve a room online?</h3>
              <p className="mt-2 text-sm leading-6 text-[#707168]">
                Online reservations are not available yet. You can email us about a room and we’ll confirm dates and guest capacity with you. An inquiry does not confirm a reservation.
              </p>
            </article>
            <article className="py-5">
              <h3 className="font-serif text-xl text-[#303a31]">What does room availability mean?</h3>
              <p className="mt-2 text-sm leading-6 text-[#707168]">
                The room list shows the latest inventory status. Date-specific availability and guest capacity are confirmed by our team when you inquire.
              </p>
            </article>
            <article className="py-5">
              <h3 className="font-serif text-xl text-[#303a31]">What is the cancellation policy?</h3>
              <p className="mt-2 text-sm leading-6 text-[#707168]">
                Our cancellation policy is coming soon. We’ll share the applicable terms with you before any reservation is confirmed.
              </p>
            </article>
          </div>
          <aside className="flex flex-col justify-between rounded-xl bg-[#eeece4] p-7 sm:p-9">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#9d8058]">A note from our guests</p>
              <h3 className="mt-3 font-serif text-2xl text-[#303a31]">Your stories belong here.</h3>
              <p className="mt-3 text-sm leading-6 text-[#707168]">
                We don’t have guest reviews to share just yet. We’ll feature genuine feedback here when it’s available.
              </p>
            </div>
            <div className="mt-8 border-t border-[#d9d5ca] pt-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#77766e]">Need a hand?</p>
              <a href={`mailto:${CONFIG.CONTACT_EMAIL}`} className="mt-2 inline-flex break-all text-sm font-medium text-[#34443a] underline decoration-[#34443a]/30 underline-offset-4 hover:decoration-[#34443a]">
                {CONFIG.CONTACT_EMAIL}
              </a>
              <p className="mt-2 text-xs text-[#77766e]">Email us with questions about rooms or your stay.</p>
            </div>
          </aside>
        </div>
      </section>

      <section id="journal" className="mx-auto flex max-w-[1440px] flex-col gap-5 px-5 py-16 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-14 lg:py-20">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9d8058]">A note from Pahivara</p>
          <h2 className="mt-3 max-w-2xl font-serif text-3xl font-normal text-[#303a31] sm:text-4xl">A little more rest, the Bicol way.</h2>
        </div>
        <Link href={CONFIG.ROUTES.REGISTER} className="inline-flex h-12 w-fit items-center rounded-full bg-[#34443a] px-7 text-xs font-medium uppercase tracking-[0.14em] text-[#fffefa] transition hover:bg-[#26372d]">
          Begin your journey
        </Link>
      </section>

      <footer className="border-t border-[#e6e2d9] bg-[#f2f0e9]">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 py-8 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-14">
          <div>
            <p className="font-serif text-lg tracking-[0.17em] text-[#303a31]">PAHIVARA</p>
            <p className="mt-1 text-[9px] uppercase tracking-[0.24em] text-[#77766e]">The Gift of Rest</p>
          </div>
          <p className="text-xs text-[#77766e]">Thoughtfully finding your somewhere.</p>
          <div className="flex gap-5 text-xs text-[#4c514a]">
            <Link href={CONFIG.ROUTES.ROOMS} className="hover:text-[#9d8058]">Rooms</Link>
            <a href="#questions" className="hover:text-[#9d8058]">FAQs</a>
            <a href={`mailto:${CONFIG.CONTACT_EMAIL}`} className="hover:text-[#9d8058]">Contact</a>
            <Link href={CONFIG.ROUTES.LOGIN} className="hover:text-[#9d8058]">Sign in</Link>
            <Link href={CONFIG.ROUTES.REGISTER} className="hover:text-[#9d8058]">Join Pahivara</Link>
          </div>
          <p className="text-[10px] text-[#88877e]">© Pahivara</p>
        </div>
      </footer>
    </main>
  );
}
