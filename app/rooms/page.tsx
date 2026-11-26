"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Building2, LayoutDashboard, Search } from "lucide-react";
import { AuthLoading } from "@/components/auth-loading";
import { useAuthGuard } from "@/hooks/useAuthGuard";
import { apiClient } from "@/lib/api";
import { CONFIG } from "@/lib/config";

interface Room {
  room_id: number;
  room_number: string;
  status: string;
  type_id: number;
  created_at: string;
}

interface RoomType {
  type_id: number;
  type_name: string;
  base_price: number | string;
}

export default function RoomsPage() {
  const { isChecking } = useAuthGuard({ requireAuth: true });
  const [rooms, setRooms] = useState<Room[]>([]);
  const [roomTypes, setRoomTypes] = useState<RoomType[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadInventory = useCallback(async () => {
    const [roomData, typeData] = await Promise.all([
      apiClient<Room[]>(CONFIG.ENDPOINTS.ROOMS, {
        method: "GET",
        requiresAuth: true,
      }),
      apiClient<RoomType[]>(CONFIG.ENDPOINTS.ROOM_TYPES, {
        method: "GET",
        requiresAuth: true,
      }),
    ]);
    return {
      rooms: Array.isArray(roomData) ? roomData : [],
      roomTypes: Array.isArray(typeData) ? typeData : [],
    };
  }, []);

  useEffect(() => {
    if (isChecking) return;
    let active = true;
    const load = async () => {
      try {
        const inventory = await loadInventory();
        if (active) {
          setRooms(inventory.rooms);
          setRoomTypes(inventory.roomTypes);
        }
      } catch (err: unknown) {
        if (active) {
          setError(err instanceof Error ? err.message : "Could not load rooms.");
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    void load();
    return () => {
      active = false;
    };
  }, [isChecking, loadInventory]);

  const visibleRooms = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    return rooms.filter((room) => {
      const matchesSearch =
        !normalizedSearch ||
        room.room_number.toLowerCase().includes(normalizedSearch);
      const matchesStatus =
        statusFilter === "all" ||
        room.status.toLowerCase() === statusFilter.toLowerCase();
      const matchesType =
        typeFilter === "all" || room.type_id.toString() === typeFilter;
      return matchesSearch && matchesStatus && matchesType;
    });
  }, [rooms, search, statusFilter, typeFilter]);

  if (isChecking) return <AuthLoading />;

  return (
    <main className="min-h-screen bg-[#f7f5ef] px-5 py-8 text-[#303a31] sm:px-8 sm:py-12">
      <div className="mx-auto max-w-6xl">
        <header className="mb-12 flex items-center justify-between border-b border-[#e6e2d9] pb-5">
          <Link href={CONFIG.ROUTES.HOME} className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#34443a]/25 font-serif text-lg text-[#34443a]">
              P
            </span>
            <span>
              <span className="block font-serif text-lg tracking-[0.17em]">PAHIVARA</span>
              <span className="mt-1 block text-[9px] uppercase tracking-[0.24em] text-[#77766e]">
                The Gift of Rest
              </span>
            </span>
          </Link>
          <Link
            href={CONFIG.ROUTES.DASHBOARD}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-[#dedbd2] bg-[#fffefa] px-4 text-xs font-medium text-[#34443a] transition hover:bg-[#34443a] hover:text-white"
          >
            <LayoutDashboard className="h-4 w-4" />
            Dashboard
          </Link>
        </header>

        <section className="mb-9">
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9d8058]">
            The Pahivara collection
          </p>
          <h1 className="mt-3 font-serif text-4xl font-normal tracking-[-0.03em] sm:text-5xl">
            Find your room.
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-[#77766e]">
            Browse rooms and room types currently listed in the Pahivara inventory.
          </p>
        </section>

        <section className="mb-8 grid gap-3 rounded-xl border border-[#e6e2d9] bg-[#fffefa] p-4 shadow-[0_6px_24px_rgba(38,43,37,0.035)] sm:grid-cols-2 lg:grid-cols-[1fr_220px_240px]">
          <label className="relative block">
            <span className="sr-only">Search room number</span>
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#89877f]" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search room number"
              className="h-11 w-full rounded-md border border-[#dedbd2] bg-white pl-10 pr-3 text-sm outline-none focus:border-[#758878] focus:ring-2 focus:ring-[#758878]/20"
            />
          </label>
          <label>
            <span className="sr-only">Filter by availability</span>
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="h-11 w-full rounded-md border border-[#dedbd2] bg-white px-3 text-sm outline-none focus:border-[#758878] focus:ring-2 focus:ring-[#758878]/20"
            >
              <option value="all">All room statuses</option>
              <option value="available">Available</option>
              <option value="occupied">Occupied</option>
              <option value="maintenance">Maintenance</option>
            </select>
          </label>
          <label className="sm:col-span-2 lg:col-span-1">
            <span className="sr-only">Filter by room type</span>
            <select
              value={typeFilter}
              onChange={(event) => setTypeFilter(event.target.value)}
              className="h-11 w-full rounded-md border border-[#dedbd2] bg-white px-3 text-sm outline-none focus:border-[#758878] focus:ring-2 focus:ring-[#758878]/20"
            >
              <option value="all">All room types</option>
              {roomTypes.map((type) => (
                <option key={type.type_id} value={type.type_id}>
                  {type.type_name}
                </option>
              ))}
            </select>
          </label>
        </section>

        <p className="mb-4 text-xs text-[#77766e]" aria-live="polite">
          {loading
            ? "Loading room inventory..."
            : `${visibleRooms.length} ${visibleRooms.length === 1 ? "room" : "rooms"} found`}
        </p>

        {error && (
          <div role="alert" className="mb-5 rounded-lg border border-[#eac9c2] bg-[#fff7f4] px-4 py-3 text-sm text-[#8d4c40]">
            {error}
          </div>
        )}

        {!loading && !error && visibleRooms.length === 0 && (
          <div className="rounded-xl border border-[#e6e2d9] bg-[#fffefa] px-6 py-14 text-center">
            <Building2 className="mx-auto h-8 w-8 text-[#a9a596]" strokeWidth={1.4} />
            <h2 className="mt-4 font-serif text-2xl">No rooms match those filters</h2>
            <p className="mt-2 text-sm text-[#77766e]">
              Try a different room number, status, or room type.
            </p>
          </div>
        )}

        <section aria-label="Room results" className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {visibleRooms.map((room) => {
            const type = roomTypes.find((item) => item.type_id === room.type_id);
            const available = room.status.toLowerCase() === "available";
            const inquirySubject = encodeURIComponent(`Stay inquiry for room ${room.room_number}`);
            const inquiryBody = encodeURIComponent(
              `Hello Pahivara,\n\nI would like to ask about room ${room.room_number}${type ? ` (${type.type_name})` : ""}.\n\nPlease let me know about date availability and guest capacity.\n\nThank you.`
            );
            return (
              <article
                key={room.room_id}
                className="rounded-xl border border-[#e6e2d9] bg-[#fffefa] p-6 shadow-[0_6px_24px_rgba(38,43,37,0.035)]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9d8058]">
                      {type?.type_name || `Room type ${room.type_id}`}
                    </p>
                    <h2 className="mt-3 font-serif text-3xl text-[#303a31]">
                      Room {room.room_number}
                    </h2>
                  </div>
                  <span className={`mt-1 inline-flex shrink-0 rounded-full px-3 py-1 text-[10px] font-medium ${
                    available
                      ? "bg-[#edf2eb] text-[#506c54]"
                      : "bg-[#f4eee5] text-[#856d46]"
                  }`}>
                    {room.status}
                  </span>
                </div>
                <div className="mt-6 flex items-end justify-between border-t border-[#eeebe4] pt-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.16em] text-[#89877f]">
                      From / night
                    </p>
                    <p className="mt-1 font-serif text-xl text-[#34443a]">
                      {type
                        ? new Intl.NumberFormat(undefined, {
                            style: "currency",
                            currency: "USD",
                            maximumFractionDigits: 0,
                          }).format(Number(type.base_price))
                        : "Price on request"}
                    </p>
                  </div>
                  <span className="text-xs text-[#77766e]">
                    {available ? "Ready for your stay" : "Currently unavailable"}
                  </span>
                </div>
                {available && (
                  <a
                    href={`mailto:${CONFIG.CONTACT_EMAIL}?subject=${inquirySubject}&body=${inquiryBody}`}
                    className="mt-5 inline-flex h-10 w-full items-center justify-center rounded-full bg-[#34443a] px-4 text-xs font-medium uppercase tracking-[0.12em] text-white transition hover:bg-[#26372d]"
                  >
                    Ask about this room
                  </a>
                )}
              </article>
            );
          })}
        </section>

        <p className="mt-8 rounded-lg border border-[#e6e2d9] bg-[#f1efe8] px-4 py-3 text-xs leading-5 text-[#77766e]">
          Room status reflects the current inventory. Date-based availability and guest capacity
          are not provided by the booking API yet.
        </p>
      </div>
    </main>
  );
}
