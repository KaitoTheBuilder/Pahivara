"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Pencil, Plus, Trash2, X } from "lucide-react";
import { AuthLoading } from "@/components/auth-loading";
import { useAuthGuard } from "@/hooks/useAuthGuard";
import { apiClient } from "@/lib/api";
import { CONFIG } from "@/lib/config";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface Guest {
  guest_id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  created_at: string;
}

interface GuestForm {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
}

const emptyGuest: GuestForm = {
  first_name: "",
  last_name: "",
  email: "",
  phone: "",
};

export default function GuestsPage() {
  const { isChecking } = useAuthGuard({ requireAuth: true });
  const [guests, setGuests] = useState<Guest[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<GuestForm>(emptyGuest);
  const [formOpen, setFormOpen] = useState(false);

  const loadGuests = useCallback(async () => {
    const data = await apiClient<Guest[]>(CONFIG.ENDPOINTS.GUESTS, {
      method: "GET",
      requiresAuth: true,
    });
    return Array.isArray(data) ? data : [];
  }, []);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setGuests(await loadGuests());
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Could not load guests.");
    } finally {
      setLoading(false);
    }
  }, [loadGuests]);

  useEffect(() => {
    if (isChecking) return;
    let active = true;
    const load = async () => {
      try {
        const result = await loadGuests();
        if (active) setGuests(result);
      } catch (err: unknown) {
        if (active) setError(err instanceof Error ? err.message : "Could not load guests.");
      } finally {
        if (active) setLoading(false);
      }
    };
    void load();
    return () => {
      active = false;
    };
  }, [isChecking, loadGuests]);

  const openNewGuest = () => {
    setError("");
    setSuccess("");
    setEditingId(null);
    setForm(emptyGuest);
    setFormOpen(true);
  };

  const editGuest = (guest: Guest) => {
    setError("");
    setSuccess("");
    setEditingId(guest.guest_id);
    setForm({
      first_name: guest.first_name,
      last_name: guest.last_name,
      email: guest.email,
      phone: guest.phone,
    });
    setFormOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
    setEditingId(null);
    setForm(emptyGuest);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");
    try {
      await apiClient(
        editingId === null
          ? CONFIG.ENDPOINTS.GUESTS
          : `${CONFIG.ENDPOINTS.GUESTS}/${editingId}`,
        {
          method: editingId === null ? "POST" : "PUT",
          requiresAuth: editingId !== null,
          body: JSON.stringify({
            first_name: form.first_name.trim(),
            last_name: form.last_name.trim(),
            email: form.email.trim(),
            phone: form.phone.trim(),
          }),
        }
      );
      setSuccess(editingId === null ? "Guest added." : "Guest details updated.");
      closeForm();
      await refresh();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Could not save guest details.");
    } finally {
      setSaving(false);
    }
  };

  const deleteGuest = async (guest: Guest) => {
    if (!window.confirm(`Delete ${guest.first_name} ${guest.last_name}?`)) return;
    setError("");
    setSuccess("");
    try {
      await apiClient(`${CONFIG.ENDPOINTS.GUESTS}/${guest.guest_id}`, {
        method: "DELETE",
        requiresAuth: true,
      });
      setSuccess("Guest deleted.");
      await refresh();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Could not delete guest.");
    }
  };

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

        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9d8058]">Guest records</p>
            <h1 className="mt-3 font-serif text-4xl font-normal tracking-[-0.03em]">Guests</h1>
            <p className="mt-2 text-sm text-[#77766e]">Manage guest contact details stored by the backend.</p>
          </div>
          <Button onClick={openNewGuest} className="h-10 w-fit rounded-full bg-[#34443a] px-5 text-white hover:bg-[#26372d]">
            <Plus className="mr-2 h-4 w-4" />
            Add guest
          </Button>
        </div>

        {error && <div role="alert" className="mb-4 rounded-lg border border-[#eac9c2] bg-[#fff7f4] px-4 py-3 text-sm text-[#8d4c40]">{error}</div>}
        {success && <div role="status" className="mb-4 rounded-lg border border-[#d6e3d2] bg-[#f3f7f1] px-4 py-3 text-sm text-[#506c54]">{success}</div>}

        {formOpen && (
          <form onSubmit={handleSubmit} className="mb-6 grid gap-4 rounded-xl border border-[#e6e2d9] bg-[#fffefa] p-5 shadow-[0_6px_24px_rgba(38,43,37,0.035)] sm:grid-cols-2">
            <div className="flex items-start justify-between sm:col-span-2">
              <div>
                <h2 className="font-serif text-xl">{editingId === null ? "Add a guest" : `Edit guest #${editingId}`}</h2>
                <p className="mt-1 text-xs text-[#77766e]">Enter the guest’s contact details.</p>
              </div>
              <button type="button" onClick={closeForm} aria-label="Close form" className="rounded-full p-2 text-[#77766e] hover:bg-[#f0eee7]"><X className="h-4 w-4" /></button>
            </div>
            <div className="space-y-2">
              <Label htmlFor="first_name">First name</Label>
              <Input id="first_name" autoComplete="given-name" maxLength={100} value={form.first_name} onChange={(event) => setForm({ ...form, first_name: event.target.value })} required className="h-11 border-[#dedbd2] bg-white" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="last_name">Last name</Label>
              <Input id="last_name" autoComplete="family-name" maxLength={100} value={form.last_name} onChange={(event) => setForm({ ...form, last_name: event.target.value })} required className="h-11 border-[#dedbd2] bg-white" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" autoComplete="email" maxLength={254} value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required className="h-11 border-[#dedbd2] bg-white" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" type="tel" autoComplete="tel" maxLength={40} value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} required className="h-11 border-[#dedbd2] bg-white" />
            </div>
            <div className="flex justify-end gap-2 sm:col-span-2">
              <Button type="button" variant="outline" onClick={closeForm} className="rounded-full">Cancel</Button>
              <Button type="submit" disabled={saving} className="rounded-full bg-[#34443a] px-5 text-white hover:bg-[#26372d]">{saving ? "Saving..." : editingId === null ? "Add guest" : "Save changes"}</Button>
            </div>
          </form>
        )}

        <section className="overflow-hidden rounded-xl border border-[#e6e2d9] bg-[#fffefa] shadow-[0_8px_32px_rgba(38,43,37,0.045)]">
          {loading ? (
            <p className="p-8 text-center text-sm text-[#77766e]">Loading guest records...</p>
          ) : guests.length === 0 ? (
            <div className="p-10 text-center">
              <p className="font-serif text-2xl">No guests yet</p>
              <p className="mt-2 text-sm text-[#77766e]">Guest records will appear here when added.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] text-left text-sm">
                <thead className="border-b border-[#e6e2d9] bg-[#f7f5ef]/70 text-[10px] uppercase tracking-[0.16em] text-[#77766e]">
                  <tr><th className="px-5 py-4 font-semibold">Guest</th><th className="px-5 py-4 font-semibold">Email</th><th className="px-5 py-4 font-semibold">Phone</th><th className="px-5 py-4 text-right font-semibold">Actions</th></tr>
                </thead>
                <tbody>
                  {guests.map((guest) => (
                    <tr key={guest.guest_id} className="border-b border-[#eeebe4] last:border-0 hover:bg-[#f7f5ef]/50">
                      <td className="px-5 py-4">
                        <span className="block font-medium text-[#303a31]">{guest.first_name} {guest.last_name}</span>
                        <span className="mt-1 block text-xs text-[#89877f]">Guest #{guest.guest_id}</span>
                      </td>
                      <td className="px-5 py-4 text-[#555a53]">{guest.email}</td>
                      <td className="px-5 py-4 text-[#555a53]">{guest.phone}</td>
                      <td className="px-5 py-4">
                        <div className="flex justify-end gap-2">
                          <button type="button" onClick={() => editGuest(guest)} className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#dedbd2] px-3 text-xs hover:bg-[#f4f2eb]"><Pencil className="h-3.5 w-3.5" />Edit</button>
                          <button type="button" onClick={() => deleteGuest(guest)} className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#ead7d0] px-3 text-xs text-[#9b5548] hover:bg-[#f8eeeb]"><Trash2 className="h-3.5 w-3.5" />Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
