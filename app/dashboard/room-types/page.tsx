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

interface RoomType {
  type_id: number;
  type_name: string;
  base_price: number | string;
  created_at: string;
}

export default function RoomTypesPage() {
  const { isChecking } = useAuthGuard({ requireAuth: true });
  const [types, setTypes] = useState<RoomType[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [typeName, setTypeName] = useState("");
  const [basePrice, setBasePrice] = useState("");
  const [formOpen, setFormOpen] = useState(false);

  const loadTypes = useCallback(async () => {
    const data = await apiClient<RoomType[]>(CONFIG.ENDPOINTS.ROOM_TYPES, {
      method: "GET",
      requiresAuth: true,
    });
    return Array.isArray(data) ? data : [];
  }, []);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setTypes(await loadTypes());
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Could not load room types.");
    } finally {
      setLoading(false);
    }
  }, [loadTypes]);

  useEffect(() => {
    if (isChecking) return;
    let active = true;
    const load = async () => {
      try {
        const result = await loadTypes();
        if (active) setTypes(result);
      } catch (err: unknown) {
        if (active) setError(err instanceof Error ? err.message : "Could not load room types.");
      } finally {
        if (active) setLoading(false);
      }
    };
    void load();
    return () => {
      active = false;
    };
  }, [isChecking, loadTypes]);

  const resetForm = () => {
    setFormOpen(false);
    setEditingId(null);
    setTypeName("");
    setBasePrice("");
  };

  const startCreate = () => {
    setError("");
    setSuccess("");
    setEditingId(null);
    setTypeName("");
    setBasePrice("");
    setFormOpen(true);
  };

  const startEdit = (type: RoomType) => {
    setError("");
    setSuccess("");
    setEditingId(type.type_id);
    setTypeName(type.type_name);
    setBasePrice(String(type.base_price));
    setFormOpen(true);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const price = Number(basePrice);
    if (!typeName.trim() || !Number.isFinite(price) || price < 0) {
      setError("Enter a room type name and a valid non-negative nightly price.");
      return;
    }

    setSaving(true);
    setError("");
    setSuccess("");
    try {
      await apiClient(
        editingId === null
          ? CONFIG.ENDPOINTS.ROOM_TYPES
          : `${CONFIG.ENDPOINTS.ROOM_TYPES}/${editingId}`,
        {
          method: editingId === null ? "POST" : "PUT",
          requiresAuth: editingId !== null,
          body: JSON.stringify({ type_name: typeName.trim(), base_price: price }),
        }
      );
      setSuccess(editingId === null ? "Room type created." : "Room type updated.");
      resetForm();
      await refresh();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Could not save this room type.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (type: RoomType) => {
    if (!window.confirm(`Delete the "${type.type_name}" room type?`)) return;
    setError("");
    setSuccess("");
    try {
      await apiClient(`${CONFIG.ENDPOINTS.ROOM_TYPES}/${type.type_id}`, {
        method: "DELETE",
        requiresAuth: true,
      });
      setSuccess("Room type deleted.");
      await refresh();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Could not delete this room type.");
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
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9d8058]">Property management</p>
            <h1 className="mt-3 font-serif text-4xl font-normal tracking-[-0.03em]">Room types</h1>
            <p className="mt-2 text-sm text-[#77766e]">Manage categories and nightly base prices.</p>
          </div>
          <Button onClick={startCreate} className="h-10 w-fit rounded-full bg-[#34443a] px-5 text-white hover:bg-[#26372d]">
            <Plus className="mr-2 h-4 w-4" />
            Add room type
          </Button>
        </div>

        {error && <div role="alert" className="mb-4 rounded-lg border border-[#eac9c2] bg-[#fff7f4] px-4 py-3 text-sm text-[#8d4c40]">{error}</div>}
        {success && <div role="status" className="mb-4 rounded-lg border border-[#d6e3d2] bg-[#f3f7f1] px-4 py-3 text-sm text-[#506c54]">{success}</div>}

        {formOpen && (
          <form onSubmit={handleSubmit} className="mb-6 grid gap-4 rounded-xl border border-[#e6e2d9] bg-[#fffefa] p-5 shadow-[0_6px_24px_rgba(38,43,37,0.035)] sm:grid-cols-2">
            <div className="flex items-start justify-between sm:col-span-2">
              <div>
                <h2 className="font-serif text-xl">{editingId === null ? "New room type" : `Edit room type #${editingId}`}</h2>
                <p className="mt-1 text-xs text-[#77766e]">Changes will appear in the room inventory.</p>
              </div>
              <button type="button" onClick={resetForm} aria-label="Close form" className="rounded-full p-2 text-[#77766e] hover:bg-[#f0eee7]"><X className="h-4 w-4" /></button>
            </div>
            <div className="space-y-2">
              <Label htmlFor="type_name">Type name</Label>
              <Input id="type_name" value={typeName} onChange={(event) => setTypeName(event.target.value)} required maxLength={100} placeholder="e.g. Garden Suite" className="h-11 border-[#dedbd2] bg-white" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="base_price">Base price per night (USD)</Label>
              <Input id="base_price" type="number" min="0" step="0.01" value={basePrice} onChange={(event) => setBasePrice(event.target.value)} required placeholder="e.g. 240" className="h-11 border-[#dedbd2] bg-white" />
            </div>
            <div className="flex justify-end gap-2 sm:col-span-2">
              <Button type="button" variant="outline" onClick={resetForm} className="rounded-full">Cancel</Button>
              <Button type="submit" disabled={saving} className="rounded-full bg-[#34443a] px-5 text-white hover:bg-[#26372d]">{saving ? "Saving..." : editingId === null ? "Create type" : "Save changes"}</Button>
            </div>
          </form>
        )}

        <section className="overflow-hidden rounded-xl border border-[#e6e2d9] bg-[#fffefa] shadow-[0_8px_32px_rgba(38,43,37,0.045)]">
          {loading ? (
            <p className="p-8 text-center text-sm text-[#77766e]">Loading room types...</p>
          ) : types.length === 0 ? (
            <div className="p-10 text-center">
              <p className="font-serif text-2xl">No room types yet</p>
              <p className="mt-2 text-sm text-[#77766e]">Create one to associate rooms with a nightly price.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead className="border-b border-[#e6e2d9] bg-[#f7f5ef]/70 text-[10px] uppercase tracking-[0.16em] text-[#77766e]">
                  <tr><th className="px-5 py-4 font-semibold">Type</th><th className="px-5 py-4 font-semibold">Base price / night</th><th className="px-5 py-4 text-right font-semibold">Actions</th></tr>
                </thead>
                <tbody>
                  {types.map((type) => (
                    <tr key={type.type_id} className="border-b border-[#eeebe4] last:border-0 hover:bg-[#f7f5ef]/50">
                      <td className="px-5 py-4">
                        <span className="block font-medium text-[#303a31]">{type.type_name}</span>
                        <span className="mt-1 block text-xs text-[#89877f]">Type #{type.type_id}</span>
                      </td>
                      <td className="px-5 py-4 font-serif text-lg text-[#34443a]">
                        {new Intl.NumberFormat(undefined, { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(Number(type.base_price))}
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex justify-end gap-2">
                          <button type="button" onClick={() => startEdit(type)} className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#dedbd2] px-3 text-xs hover:bg-[#f4f2eb]"><Pencil className="h-3.5 w-3.5" />Edit</button>
                          <button type="button" onClick={() => handleDelete(type)} className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#ead7d0] px-3 text-xs text-[#9b5548] hover:bg-[#f8eeeb]"><Trash2 className="h-3.5 w-3.5" />Delete</button>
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
