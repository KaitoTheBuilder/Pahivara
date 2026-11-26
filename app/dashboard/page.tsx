"use client";

import { clearTokens } from "@/lib/auth";
import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Building2,
  CheckCircle2,
  Eye,
  LogOut,
  Pencil,
  Plus,
  RefreshCw,
  Trash2,
  X,
  Wrench,
} from "lucide-react";
import { useAuthGuard } from "@/hooks/useAuthGuard";
import { apiClient } from "@/lib/api";
import { CONFIG } from "@/lib/config";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface Room {
  room_id: number;
  room_number: string;
  status: string;
  type_id: number;
  created_at: string;
  updated_at: string;
}

interface RoomType {
  type_id: number;
  type_name: string;
  base_price: number | string;
  created_at: string;
  updated_at: string;
}

interface RoomsResult {
  rooms: Room[];
  roomTypes: RoomType[];
  roomTypesError: string | null;
}

export default function DashboardPage() {
  const router = useRouter();
  const { isChecking } = useAuthGuard({ requireAuth: true });

  // Data states
  const [rooms, setRooms] = useState<Room[]>([]);
  const [roomTypes, setRoomTypes] = useState<RoomType[]>([]);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Form states (shared for create and update)
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [roomNumber, setRoomNumber] = useState("");
  const [roomStatus, setRoomStatus] = useState("Available");
  const [roomTypeId, setRoomTypeId] = useState("");

  // READ (all rooms)
  const fetchRooms = useCallback(async (): Promise<RoomsResult> => {
    const data = await apiClient<Room[]>(CONFIG.ENDPOINTS.ROOMS, {
      method: "GET",
      requiresAuth: true,
    });

    try {
      const types = await apiClient<RoomType[]>(CONFIG.ENDPOINTS.ROOM_TYPES, {
        method: "GET",
        requiresAuth: true,
      });
      return {
        rooms: Array.isArray(data) ? data : [],
        roomTypes: Array.isArray(types) ? types : [],
        roomTypesError: null,
      };
    } catch (err: unknown) {
      return {
        rooms: Array.isArray(data) ? data : [],
        roomTypes: [],
        roomTypesError:
          err instanceof Error
            ? `Rooms loaded, but room types could not be fetched: ${err.message}`
            : "Rooms loaded, but room types could not be fetched.",
      };
    }
  }, []);

  useEffect(() => {
    if (isChecking) return;

    let active = true;
    const loadRooms = async () => {
      try {
        const result = await fetchRooms();
        if (!active) return;
        setRooms(result.rooms);
        setRoomTypes(result.roomTypes);
        if (result.roomTypesError) setError(result.roomTypesError);
      } catch (err: unknown) {
        if (active) {
          setError(err instanceof Error ? err.message : "Failed to fetch rooms");
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    void loadRooms();
    return () => {
      active = false;
    };
  }, [isChecking, fetchRooms]);

  const refreshRooms = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const result = await fetchRooms();
      setRooms(result.rooms);
      setRoomTypes(result.roomTypes);
      if (result.roomTypesError) setError(result.roomTypesError);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to fetch rooms");
    } finally {
      setLoading(false);
    }
  }, [fetchRooms]);

  // READ (single room)
  const handleViewOne = async (roomId: number) => {
    setError("");
    setSuccess("");
    try {
      const data = await apiClient<Room>(
        `${CONFIG.ENDPOINTS.ROOMS}/${roomId}`,
        {
          method: "GET",
          requiresAuth: true,
        }
      );
      setSelectedRoom(data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to load room details");
    }
  };

  // Open form for CREATE
  const openCreateForm = () => {
    setEditingId(null);
    setRoomNumber("");
    setRoomStatus("Available");
    setRoomTypeId(roomTypes[0]?.type_id.toString() || "");
    setSelectedRoom(null);
    setError("");
    setSuccess("");
    setShowForm(true);
  };

  // Open form for UPDATE
  const openEditForm = (room: Room) => {
    setEditingId(room.room_id);
    setRoomNumber(room.room_number);
    setRoomStatus(room.status);
    setRoomTypeId(room.type_id?.toString() || "");
    setSelectedRoom(null);
    setError("");
    setSuccess("");
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setRoomNumber("");
    setRoomStatus("Available");
    setRoomTypeId("");
  };

  // CREATE / UPDATE submit handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    setSuccess("");

    const typeId = Number(roomTypeId);
    if (!roomNumber.trim() || !roomStatus.trim() || !typeId) {
      setError("Room number, status, and room type are required.");
      setSubmitting(false);
      return;
    }

    try {
      if (editingId !== null) {
        // UPDATE (PUT /rooms/:id)
        await apiClient(`${CONFIG.ENDPOINTS.ROOMS}/${editingId}`, {
          method: "PUT",
          requiresAuth: true,
          body: JSON.stringify({
            room_number: roomNumber.trim(),
            status: roomStatus.trim(),
            type_id: typeId,
          }),
        });
        setSuccess(`Room #${editingId} updated successfully.`);
      } else {
        // CREATE (POST /rooms)
        await apiClient(CONFIG.ENDPOINTS.ROOMS, {
          method: "POST",
          requiresAuth: false,
          body: JSON.stringify({
            room_number: roomNumber.trim(),
            status: roomStatus.trim(),
            type_id: typeId,
          }),
        });
        setSuccess("New room created successfully.");
      }

      closeForm();
      setLoading(true);
      await refreshRooms();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Operation failed.");
    } finally {
      setSubmitting(false);
    }
  };

  // DELETE (DELETE /rooms/:id)
  const handleDelete = async (roomId: number) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete Room #${roomId}?`
    );
    if (!confirmed) return;

    setError("");
    setSuccess("");
    try {
      await apiClient(`${CONFIG.ENDPOINTS.ROOMS}/${roomId}`, {
        method: "DELETE",
        requiresAuth: true,
      });

      if (selectedRoom?.room_id === roomId) {
        setSelectedRoom(null);
      }
      setSuccess(`Room #${roomId} deleted successfully.`);
      setLoading(true);
      await refreshRooms();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to delete room.");
    }
  };

  const handleLogout = () => {
    clearTokens();
    router.push(CONFIG.ROUTES.LOGIN);
  };

  const availableRooms = rooms.filter(
    (room) => room.status.toLowerCase() === "available"
  ).length;
  const occupiedRooms = rooms.filter(
    (room) => room.status.toLowerCase() === "occupied"
  ).length;
  const maintenanceRooms = rooms.filter(
    (room) => room.status.toLowerCase() === "maintenance"
  ).length;

  if (isChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-sm text-muted-foreground">Verifying session...</div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#f7f5ef] px-5 py-8 font-sans text-[#303a31] sm:px-8 sm:py-12">
      <div className="mx-auto w-full max-w-[1180px]">
        <header className="mb-10 flex items-center justify-between border-b border-[#e6e2d9] pb-5">
          <div className="flex items-center gap-5">
            <Link
              href={CONFIG.ROUTES.HOME}
              aria-label="Pahivara home"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#34443a]/25 font-serif text-xl text-[#34443a] transition-colors hover:bg-[#34443a] hover:text-white"
            >
              P
            </Link>
            <div>
              <p className="font-serif text-[17px] leading-none tracking-[0.17em] text-[#303a31]">
                PAHIVARA
              </p>
              <p className="mt-1 text-[9px] uppercase tracking-[0.24em] text-[#77766e]">
                The Gift of Rest
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href={CONFIG.ROUTES.HOME}
              className="hidden text-sm text-[#62675d] transition hover:text-[#9d8058] sm:inline"
            >
              Return to site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-[#e6e2d9] bg-[#fffefa] px-4 text-sm text-[#34443a] transition-colors hover:border-[#34443a] hover:bg-[#34443a] hover:text-white"
            >
              <LogOut className="h-4 w-4" strokeWidth={1.8} />
              Sign out
            </button>
          </div>
        </header>

        <nav aria-label="Dashboard sections" className="mb-8 flex gap-2 overflow-x-auto pb-1">
          <Link href={CONFIG.ROUTES.DASHBOARD} aria-current="page" className="rounded-full bg-[#34443a] px-4 py-2 text-xs font-medium text-white">
            Dashboard
          </Link>
          <Link href={CONFIG.ROUTES.ROOMS} className="rounded-full border border-[#dedbd2] bg-[#fffefa] px-4 py-2 text-xs text-[#555a53] transition hover:border-[#34443a]">
            Browse rooms
          </Link>
          <Link href={CONFIG.ROUTES.ROOM_TYPES} className="rounded-full border border-[#dedbd2] bg-[#fffefa] px-4 py-2 text-xs text-[#555a53] transition hover:border-[#34443a]">
            Room types
          </Link>
          <Link href={CONFIG.ROUTES.GUESTS} className="rounded-full border border-[#dedbd2] bg-[#fffefa] px-4 py-2 text-xs text-[#555a53] transition hover:border-[#34443a]">
            Guests
          </Link>
          <Link href={CONFIG.ROUTES.OPERATIONS} className="rounded-full border border-[#dedbd2] bg-[#fffefa] px-4 py-2 text-xs text-[#555a53] transition hover:border-[#34443a]">
            Bookings &amp; payments
          </Link>
        </nav>

        <section className="mb-8 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9d8058]">
              Albay · Bicol Region
            </p>
            <h1 className="mt-3 font-serif text-4xl font-normal tracking-[-0.03em] text-[#303a31] sm:text-5xl">
              Kumusta, host.
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-[#77766e]">
              Your Pahivara dashboard for managing rooms, rates, and guest details.
              Made for a warm welcome and a slower rhythm beneath Mayon.
            </p>
          </div>
          <div className="flex flex-col items-start gap-4 lg:items-end">
            <span className="flex items-center gap-2 text-xs text-[#77766e]">
              <span className="h-2 w-2 rounded-full bg-[#718674]" />
              Live Bicol room inventory
            </span>
            <Link href={CONFIG.ROUTES.ROOMS} className="inline-flex h-10 items-center rounded-full border border-[#dedbd2] bg-[#fffefa] px-4 text-xs font-medium text-[#34443a] transition hover:bg-[#34443a] hover:text-white">
              Browse live rooms
            </Link>
          </div>
        </section>

        <section aria-label="Room summary" className="mb-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: "Total rooms", value: rooms.length, icon: Building2 },
            { label: "Available", value: availableRooms, icon: CheckCircle2 },
            { label: "Occupied", value: occupiedRooms, icon: Building2 },
            { label: "In maintenance", value: maintenanceRooms, icon: Wrench },
          ].map(({ label, value, icon: Icon }) => (
            <Card
              key={label}
              className="rounded-xl border-[#e6e2d9] bg-[#fffefa] shadow-[0_6px_24px_rgba(38,43,37,0.035)]"
            >
              <CardContent className="flex items-center justify-between p-5">
                <div>
                  <p className="text-xs text-[#77766e]">{label}</p>
                  <p className="mt-2 font-serif text-3xl text-[#303a31]">
                    {loading ? "—" : value}
                  </p>
                </div>
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f0eee7] text-[#667768]">
                  <Icon className="h-5 w-5" strokeWidth={1.6} />
                </span>
              </CardContent>
            </Card>
          ))}
        </section>

        {error && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}
        {success && (
          <div className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            {success}
          </div>
        )}

        {showForm && (
          <Card className="mb-6 rounded-xl border-[#e6e2d9] bg-[#fffefa] shadow-[0_8px_32px_rgba(38,43,37,0.06)]">
            <CardHeader className="flex flex-row items-start justify-between space-y-0 px-5 pt-5 pb-3">
              <div>
                <CardTitle className="font-serif text-xl font-normal text-[#303a31]">
                  {editingId ? `Update Room #${editingId}` : "Create New Room"}
                </CardTitle>
                <CardDescription className="mt-1 text-[13px] text-[#77766e]">
                  {editingId
                    ? "Update the room number, status, and room type."
                    : "Add a room using the backend room fields."}
                </CardDescription>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={closeForm}
                className="text-[#62675d] hover:bg-[#f0eee7]"
              >
                <X className="h-4 w-4" />
              </Button>
            </CardHeader>
            <CardContent className="px-5 pb-5">
              <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="room_number" className="text-[13px] text-[#464b43]">
                    Room Number
                  </Label>
                  <Input
                    id="room_number"
                    placeholder="e.g. '101'"
                    value={roomNumber}
                    onChange={(e) => setRoomNumber(e.target.value)}
                    required
                    className="h-11 border-[#dedbd2] bg-white shadow-none focus-visible:border-[#758878] focus-visible:ring-[#758878]/20"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="room_status" className="text-[13px] text-[#464b43]">
                    Status
                  </Label>
                  <Input
                    id="room_status"
                    placeholder="e.g. Available"
                    value={roomStatus}
                    onChange={(e) => setRoomStatus(e.target.value)}
                    required
                    className="h-11 border-[#dedbd2] bg-white shadow-none focus-visible:border-[#758878] focus-visible:ring-[#758878]/20"
                  />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="room_type" className="text-[13px] text-[#464b43]">
                    Room Type
                  </Label>
                  <select
                    id="room_type"
                    value={roomTypeId}
                    onChange={(e) => setRoomTypeId(e.target.value)}
                    required
                    className="h-11 w-full rounded-md border border-[#dedbd2] bg-white px-3 text-sm text-[#303a31] outline-none focus-visible:border-[#758878] focus-visible:ring-2 focus-visible:ring-[#758878]/20"
                  >
                    <option value="">Select a room type</option>
                    {roomTypes.map((type) => (
                      <option key={type.type_id} value={type.type_id}>
                        {type.type_name} - ${Number(type.base_price).toLocaleString()}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex justify-end gap-2 sm:col-span-2">
                  <Button type="button" variant="outline" onClick={closeForm}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={submitting} className="rounded-full bg-[#34443a] px-5 text-white hover:bg-[#26372d]">
                    {submitting
                      ? "Saving..."
                      : editingId
                      ? "Save Changes"
                      : "Create Room"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {selectedRoom && (
          <Card className="mb-6 rounded-xl border-[#e6e2d9] bg-[#fffefa] shadow-[0_8px_32px_rgba(38,43,37,0.06)]">
            <CardHeader className="flex flex-row items-start justify-between space-y-0 px-5 pt-5 pb-3">
              <div>
                <CardTitle className="font-serif text-xl font-normal text-[#303a31]">
                  Room Details (ID: {selectedRoom.room_id})
                </CardTitle>
                <CardDescription className="mt-1 text-[13px] text-[#77766e]">
                  Fetched directly from GET /rooms/{selectedRoom.room_id}
                </CardDescription>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSelectedRoom(null)}
                className="text-[#62675d] hover:bg-[#f0eee7]"
              >
                <X className="h-4 w-4" />
              </Button>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4 px-5 pb-5 text-sm md:grid-cols-5">
              <div>
                <span className="block text-xs text-[#77766e]">Room ID</span>
                <span className="font-medium">{selectedRoom.room_id}</span>
              </div>
              <div>
                <span className="block text-xs text-[#77766e]">Room Number</span>
                <span className="font-medium">{selectedRoom.room_number}</span>
              </div>
              <div>
                <span className="block text-xs text-[#77766e]">Status</span>
                <span className="font-medium">{selectedRoom.status}</span>
              </div>
              <div>
                <span className="block text-xs text-[#77766e]">Room Type</span>
                <span className="font-medium">
                  {roomTypes.find((type) => type.type_id === selectedRoom.type_id)?.type_name ||
                    `Type #${selectedRoom.type_id}`}
                </span>
              </div>
              <div>
                <span className="block text-xs text-[#77766e]">Created At</span>
                <span className="font-medium">
                  {selectedRoom.created_at
                    ? new Date(selectedRoom.created_at).toLocaleDateString()
                    : "-"}
                </span>
              </div>
            </CardContent>
          </Card>
        )}

        <Card className="rounded-xl border-[#e6e2d9] bg-[#fffefa] shadow-[0_8px_32px_rgba(38,43,37,0.05)]">
          <CardHeader className="flex flex-row items-start justify-between gap-4 px-5 pt-5 pb-4">
            <div>
              <CardTitle className="font-serif text-xl leading-none font-normal text-[#303a31]">
                Rooms
              </CardTitle>
              <CardDescription className="mt-2 text-[13px] text-[#77766e]">
                A live list of rooms stored in the Pahivara backend.
              </CardDescription>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setError("");
                  setLoading(true);
                  void refreshRooms();
                }}
                disabled={loading}
                className="inline-flex h-10 items-center gap-2 rounded-full border border-[#dedbd2] bg-white px-4 text-[13px] text-[#34443a] shadow-[0_1px_2px_rgba(38,43,37,0.04)] transition-colors hover:bg-[#f4f2eb] disabled:opacity-60"
              >
                <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} strokeWidth={1.8} />
                Refresh
              </button>
              <button
                type="button"
                onClick={openCreateForm}
                className="inline-flex h-10 items-center gap-2 rounded-full border border-[#34443a] bg-[#34443a] px-4 text-[13px] text-white shadow-[0_1px_2px_rgba(38,43,37,0.12)] transition-colors hover:bg-[#26372d]"
              >
                <Plus className="h-4 w-4" strokeWidth={1.8} />
                Create Room
              </button>
            </div>
          </CardHeader>
          <CardContent className="px-5 pb-5">
            <div className="overflow-x-auto">
              <Table className="min-w-[860px]">
                <TableHeader>
                  <TableRow className="border-b border-[#e6e2d9] bg-[#f7f5ef]/70 hover:bg-[#f7f5ef]/70">
                    <TableHead className="h-11 w-[80px] pl-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#77766e]">ID</TableHead>
                    <TableHead className="h-11 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#77766e]">Room Number</TableHead>
                    <TableHead className="h-11 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#77766e]">Status</TableHead>
                    <TableHead className="h-11 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#77766e]">Type</TableHead>
                    <TableHead className="h-11 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#77766e]">Created At</TableHead>
                    <TableHead className="h-11 pr-4 text-right text-[10px] font-semibold uppercase tracking-[0.16em] text-[#77766e]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {loading ? (
                    <TableRow>
                      <TableCell colSpan={6} className="h-24 text-center text-[#77766e]">
                        Loading rooms...
                      </TableCell>
                    </TableRow>
                  ) : rooms.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} className="h-24 text-center text-[#77766e]">
                        No rooms found. Click &quot;Create Room&quot; to add one.
                      </TableCell>
                    </TableRow>
                  ) : (
                    rooms.map((room) => (
                      <TableRow key={room.room_id} className="border-b border-[#eeebe4] transition-colors hover:bg-[#f7f5ef]/60">
                        <TableCell className="h-[60px] pl-4 text-[13px] text-[#77766e]">
                          {room.room_id}
                        </TableCell>
                        <TableCell className="text-[13px] font-medium text-[#303a31]">
                          {room.room_number}
                        </TableCell>
                        <TableCell className="text-[13px] text-[#303a31]">
                          <span className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-medium ${
                            room.status.toLowerCase() === "available"
                              ? "bg-[#edf2eb] text-[#506c54]"
                              : room.status.toLowerCase() === "occupied"
                              ? "bg-[#f5eee2] text-[#8a6b36]"
                              : "bg-[#f4e9e5] text-[#925c4f]"
                          }`}>
                            {room.status}
                          </span>
                        </TableCell>
                        <TableCell className="text-[13px] text-[#555a53]">
                          {roomTypes.find((type) => type.type_id === room.type_id)?.type_name ||
                            `Type #${room.type_id}`}
                        </TableCell>
                        <TableCell className="text-[13px] text-[#77766e]">
                          {room.created_at
                            ? new Date(room.created_at).toLocaleDateString()
                            : "-"}
                        </TableCell>
                        <TableCell className="pr-4 text-right">
                          <div className="flex justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => handleViewOne(room.room_id)}
                              className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#dedbd2] bg-white px-3 text-[12px] text-[#34443a] hover:bg-[#f4f2eb]"
                            >
                              <Eye className="h-3.5 w-3.5" strokeWidth={1.8} />
                              Read
                            </button>
                            <button
                              type="button"
                              onClick={() => openEditForm(room)}
                              className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#dedbd2] bg-white px-3 text-[12px] text-[#34443a] hover:bg-[#f4f2eb]"
                            >
                              <Pencil className="h-3.5 w-3.5" strokeWidth={1.8} />
                              Update
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDelete(room.room_id)}
                              className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#ead7d0] bg-white px-3 text-[12px] text-[#9b5548] hover:bg-[#f8eeeb]"
                            >
                              <Trash2 className="h-3.5 w-3.5" strokeWidth={1.8} />
                              Delete
                            </button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
        <footer className="mt-8 flex flex-col gap-2 border-t border-[#e6e2d9] pt-5 text-[10px] uppercase tracking-[0.16em] text-[#89877f] sm:flex-row sm:items-center sm:justify-between">
          <span>Pahivara · The Gift of Rest</span>
          <span>Room management</span>
        </footer>
      </div>
    </main>
  );
}