"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CONFIG } from "@/lib/config";

const stays = [
  {
    name: "The Serein House",
    location: "Ubud, Bali",
    destination: "Bali",
    price: "$420",
    note: "Garden villa · Breakfast included",
    image:
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Kiri no Mori",
    location: "Kyoto, Japan",
    destination: "Kyoto",
    price: "$560",
    note: "Private onsen · Forest view",
    image:
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Casa della Quiete",
    location: "Tuscany, Italy",
    destination: "Tuscany",
    price: "$485",
    note: "Country estate · Slow living",
    image:
      "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1200&q=85",
  },
];

export default function Home() {
  const [destination, setDestination] = useState("Everywhere");
  const [guests, setGuests] = useState("2 guests");
  const [searchSubmitted, setSearchSubmitted] = useState(false);

  const visibleStays =
    destination === "Everywhere"
      ? stays
      : stays.filter((stay) => stay.destination === destination);

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSearchSubmitted(true);
    document.getElementById("stays")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main>
      <div className="bg-[#34443a] px-4 py-2 text-center text-[10px] font-medium uppercase tracking-[0.2em] text-[#f8f6f1] sm:text-xs">
        A quieter kind of escape <span className="mx-2 text-[#c3a77b]">—</span> Discover the Pahivara collection
      </div>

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

        <nav aria-label="Main navigation" className="hidden items-center gap-9 md:flex">
          <a href="#stays" className="text-sm text-[#4c514a] transition hover:text-[#a48559]">Stays</a>
          <a href="#philosophy" className="text-sm text-[#4c514a] transition hover:text-[#a48559]">Our philosophy</a>
          <a href="#journal" className="text-sm text-[#4c514a] transition hover:text-[#a48559]">The journal</a>
        </nav>

        <div className="flex items-center gap-2 sm:gap-4">
          <Link
            href={CONFIG.ROUTES.LOGIN}
            className="hidden text-sm font-medium text-[#3c443c] transition hover:text-[#a48559] sm:inline"
          >
            Sign in
          </Link>
          <Link
            href={CONFIG.ROUTES.REGISTER}
            className="inline-flex h-10 items-center rounded-full bg-[#34443a] px-5 text-xs font-medium tracking-wide text-[#fffefa] transition hover:bg-[#26372d]"
          >
            Plan your stay
          </Link>
          <a href="#stays" className="inline-flex h-10 items-center rounded-full border border-[#e4e0d7] px-4 text-xs font-medium text-[#34443a] md:hidden">
            Explore
          </a>
        </div>
      </header>

      <section className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14" aria-labelledby="hero-title">
        <div
          className="pahivara-media relative flex min-h-[570px] items-end bg-[#50584e] sm:min-h-[640px] lg:min-h-[700px]"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(20,27,22,.58) 0%, rgba(20,27,22,.24) 48%, rgba(20,27,22,.03) 100%), linear-gradient(0deg, rgba(15,20,16,.22), transparent 55%), url('https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=2200&q=90')",
          }}
        >
          <div className="relative z-[1] max-w-3xl px-7 pb-20 pt-24 text-[#fffefa] sm:px-12 sm:pb-24 lg:px-20 lg:pb-28">
            <p className="mb-5 text-[10px] font-medium uppercase tracking-[0.32em] text-[#e2d4bd] sm:text-xs">
              A stay that brings you back to yourself
            </p>
            <h1 id="hero-title" className="max-w-2xl font-serif text-6xl font-normal leading-[0.97] tracking-[-0.035em] sm:text-7xl lg:text-[92px]">
              The art of<br />doing <em className="font-normal text-[#e2d4bd]">nothing.</em>
            </h1>
            <p className="mt-6 max-w-md text-sm leading-7 text-white/85 sm:text-base">
              Considered places for unhurried mornings, open space, and the luxury of feeling entirely at ease.
            </p>
            <a href="#stays" className="mt-9 inline-flex items-center border-b border-[#e2d4bd]/70 pb-2 text-xs font-medium uppercase tracking-[0.19em] text-white transition hover:border-white">
              Find your somewhere
            </a>
          </div>
          <div className="absolute bottom-8 right-8 hidden items-center gap-3 text-[10px] uppercase tracking-[0.22em] text-white/75 lg:flex">
            <span className="h-px w-9 bg-white/70" /> 01 / 03
          </div>
        </div>

        <form
          onSubmit={handleSearch}
          className="relative z-[2] mx-auto -mt-7 grid max-w-5xl gap-2 rounded-xl border border-[#e6e1d8] bg-[#fffefa] p-3 shadow-[0_20px_60px_rgba(38,43,37,.11)] sm:grid-cols-2 sm:gap-0 sm:p-2 lg:grid-cols-[1.2fr_1fr_1fr_0.85fr_auto]"
          aria-label="Search for a stay"
        >
          <label className="flex min-h-14 items-center px-4 sm:border-r sm:border-[#e9e5dd]">
            <span className="min-w-0 flex-1">
              <span className="block text-[9px] font-semibold uppercase tracking-[0.2em] text-[#77766e]">Destination</span>
              <select
                value={destination}
                onChange={(event) => {
                  setDestination(event.target.value);
                  setSearchSubmitted(false);
                }}
                className="mt-1 w-full appearance-none bg-transparent text-sm text-[#303a31] outline-none"
                aria-label="Choose a destination"
              >
                <option>Everywhere</option>
                <option>Bali</option>
                <option>Kyoto</option>
                <option>Tuscany</option>
              </select>
            </span>
          </label>

          <label className="flex min-h-14 items-center px-4 sm:border-r sm:border-[#e9e5dd]">
            <span className="min-w-0 flex-1">
              <span className="block text-[9px] font-semibold uppercase tracking-[0.2em] text-[#77766e]">Check in</span>
              <input type="date" className="mt-1 w-full bg-transparent text-xs text-[#555a53] outline-none" aria-label="Check-in date" />
            </span>
          </label>

          <label className="flex min-h-14 items-center px-4 sm:border-r sm:border-[#e9e5dd]">
            <span className="min-w-0 flex-1">
              <span className="block text-[9px] font-semibold uppercase tracking-[0.2em] text-[#77766e]">Check out</span>
              <input type="date" className="mt-1 w-full bg-transparent text-xs text-[#555a53] outline-none" aria-label="Check-out date" />
            </span>
          </label>

          <label className="flex min-h-14 items-center px-4">
            <span className="min-w-0 flex-1">
              <span className="block text-[9px] font-semibold uppercase tracking-[0.2em] text-[#77766e]">Guests</span>
              <select
                value={guests}
                onChange={(event) => setGuests(event.target.value)}
                className="mt-1 w-full appearance-none bg-transparent text-sm text-[#303a31] outline-none"
                aria-label="Number of guests"
              >
                <option>1 guest</option>
                <option>2 guests</option>
                <option>3 guests</option>
                <option>4 guests</option>
                <option>5+ guests</option>
              </select>
            </span>
          </label>

          <Button type="submit" className="h-12 rounded-full bg-[#34443a] px-6 text-xs font-medium uppercase tracking-[0.12em] text-[#fffefa] hover:bg-[#26372d] sm:col-span-2 lg:col-span-1">
            Explore stays
          </Button>
        </form>

        <div className="mx-auto flex max-w-5xl flex-col gap-3 px-2 pb-10 pt-5 text-[10px] uppercase tracking-[0.15em] text-[#77766e] sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <span>Small collection. Exceptional care.</span>
          <span>Personally selected, always</span>
        </div>
      </section>

      <section id="stays" className="mx-auto max-w-[1440px] scroll-mt-8 px-5 pb-24 pt-16 sm:px-8 lg:px-14 lg:pb-32 lg:pt-20">
        <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9d8058]">The Pahivara collection</p>
            <h2 className="mt-3 font-serif text-4xl font-normal tracking-[-0.025em] text-[#303a31] sm:text-5xl">
              Places to <em>pause.</em>
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-6 text-[#707168]">
              Each stay is chosen for its sense of place, thoughtful details, and room to breathe.
            </p>
          </div>
          <a href="#philosophy" className="inline-flex items-center text-xs font-medium uppercase tracking-[0.16em] text-[#34443a] hover:text-[#9d8058]">
            Our point of view
          </a>
        </div>

        {searchSubmitted && (
          <p role="status" className="mb-5 text-sm text-[#5b645b]">
            {visibleStays.length
              ? `Showing our ${destination === "Everywhere" ? "signature" : destination} stays for ${guests}.`
              : "We are thoughtfully growing this collection. Try another destination."}
          </p>
        )}

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {visibleStays.map((stay, index) => (
            <article key={stay.name}>
              <Link href={CONFIG.ROUTES.REGISTER} className="block">
                <div
                  className="pahivara-media relative aspect-[1.25]"
                  style={{ backgroundImage: `url('${stay.image}')` }}
                  role="img"
                  aria-label={`${stay.name}, ${stay.location}`}
                >
                  <span className="absolute left-4 top-4 rounded-full bg-[#fffefa]/90 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.17em] text-[#3f493f] backdrop-blur-sm">
                    {index === 0 ? "A Pahivara favourite" : "The considered collection"}
                  </span>
                </div>
                <div className="flex items-start justify-between gap-4 pt-4">
                  <div>
                    <h3 className="font-serif text-2xl text-[#303a31]">{stay.name}</h3>
                    <p className="mt-1 text-xs text-[#77766e]">{stay.location}</p>
                    <p className="mt-3 text-xs text-[#77766e]">{stay.note}</p>
                  </div>
                  <p className="shrink-0 pt-1 text-right text-sm font-medium text-[#34443a]">
                    {stay.price}<span className="block pt-1 text-[9px] font-normal uppercase tracking-[0.15em] text-[#77766e]">per night</span>
                  </p>
                </div>
              </Link>
            </article>
          ))}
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
              We believe the most meaningful journeys leave space for stillness. Pahivara brings together quietly beautiful places and the people who care for them—so you can leave the details to us, and return to what matters.
            </p>
            <Link href={CONFIG.ROUTES.REGISTER} className="mt-8 inline-flex items-center border-b border-[#34443a]/35 pb-2 text-xs font-medium uppercase tracking-[0.17em] text-[#34443a] transition hover:border-[#9d8058] hover:text-[#9d8058]">
              Get to know us
            </Link>
          </div>
        </div>
      </section>

      <section id="journal" className="mx-auto flex max-w-[1440px] flex-col gap-5 px-5 py-16 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-14 lg:py-20">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9d8058]">A note from Pahivara</p>
          <h2 className="mt-3 max-w-2xl font-serif text-3xl font-normal text-[#303a31] sm:text-4xl">Make room for a little more rest.</h2>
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
            <Link href={CONFIG.ROUTES.LOGIN} className="hover:text-[#9d8058]">Sign in</Link>
            <Link href={CONFIG.ROUTES.REGISTER} className="hover:text-[#9d8058]">Join Pahivara</Link>
          </div>
          <p className="text-[10px] text-[#88877e]">© Pahivara</p>
        </div>
      </footer>
    </main>
  );
}
