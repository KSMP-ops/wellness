"use client";

import React, { useState } from "react";
import { Eye, EyeOff, Pencil, Plus, Star, Trash2 } from "lucide-react";
import { useWellnessStore } from "@/lib/store/wellness-store";
import { formatDurationLong, formatInr } from "@/lib/format";
import { serviceFormSchema } from "@/lib/validation";
import { Modal } from "@/components/ui/Modal";
import type { DeliveryMode, ServiceCategory, WellnessService } from "@/lib/types";

const CATEGORIES: ServiceCategory[] = [
  "Individual",
  "Couples & Family",
  "Assessments",
  "In-Home",
];
const ALL_MODES: DeliveryMode[] = ["In-Person", "Online", "Home Visit"];

export function AdminServices() {
  const {
    services,
    upsertService,
    toggleServiceActive,
    toggleServiceFeatured,
    deleteService,
    pushToast,
  } = useWellnessStore();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | undefined>(undefined);
  const [name, setName] = useState("");
  const [category, setCategory] = useState<ServiceCategory>("Individual");
  const [tagline, setTagline] = useState("");
  const [description, setDescription] = useState("");
  const [priceInr, setPriceInr] = useState("2000");
  const [durationMinutes, setDurationMinutes] = useState("60");
  const [modes, setModes] = useState<DeliveryMode[]>(["In-Person", "Online"]);
  const [includesText, setIncludesText] = useState("");
  const [isFeatured, setIsFeatured] = useState(false);
  const [isActive, setIsActive] = useState(true);
  const [formError, setFormError] = useState("");

  const openNew = () => {
    setEditingId(undefined);
    setName("");
    setCategory("Individual");
    setTagline("");
    setDescription("");
    setPriceInr("2000");
    setDurationMinutes("60");
    setModes(["In-Person", "Online"]);
    setIncludesText("");
    setIsFeatured(false);
    setIsActive(true);
    setFormError("");
    setModalOpen(true);
  };

  const openEdit = (srv: WellnessService) => {
    setEditingId(srv.id);
    setName(srv.name);
    setCategory(srv.category);
    setTagline(srv.tagline);
    setDescription(srv.description);
    setPriceInr(String(srv.priceInr));
    setDurationMinutes(String(srv.durationMinutes));
    setModes(srv.deliveryModes);
    setIncludesText(srv.includes.join("\n"));
    setIsFeatured(srv.isFeatured);
    setIsActive(srv.isActive);
    setFormError("");
    setModalOpen(true);
  };

  const handleToggleMode = (mode: DeliveryMode) => {
    setModes((prev) =>
      prev.includes(mode) ? prev.filter((m) => m !== mode) : [...prev, mode]
    );
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = serviceFormSchema.safeParse({
      name,
      category,
      tagline,
      description,
      priceInr,
      durationMinutes,
      deliveryModes: modes,
      includesText,
      isFeatured,
      isActive,
    });
    if (!parsed.success) {
      setFormError(parsed.error.issues[0]?.message || "Please check all fields.");
      return;
    }

    const includes = parsed.data.includesText
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    upsertService({
      id: editingId,
      name: parsed.data.name,
      category: parsed.data.category,
      tagline: parsed.data.tagline,
      description: parsed.data.description,
      priceInr: parsed.data.priceInr,
      durationMinutes: parsed.data.durationMinutes,
      deliveryModes: parsed.data.deliveryModes,
      includes: includes.length > 0 ? includes : ["Guided wellness session"],
      isFeatured: parsed.data.isFeatured,
      isActive: parsed.data.isActive,
    });

    pushToast(
      editingId
        ? `Updated "${parsed.data.name}" — live across Services & Booking.`
        : `Added "${parsed.data.name}" to catalog.`,
      "success"
    );
    setModalOpen(false);
  };

  return (
    <div className="space-y-5 animate-calm-in">
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#EAE4D8] bg-white p-5 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-serif text-2xl font-medium text-[#263B32]">
            Service & Pricing Management
          </h2>
          <p className="text-xs text-[#43594F]">
            Edits update live on the Services page, Homepage highlights, and
            Booking flow.
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#263B32] px-5 py-2.5 text-xs font-medium text-[#FAF8F2] hover:bg-[#1B2B24]"
        >
          <Plus className="h-3.5 w-3.5 text-[#A6B9A2]" />
          Add New Service
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {services.map((srv) => (
          <div
            key={srv.id}
            className={`flex flex-col justify-between rounded-2xl border p-5 transition-colors ${
              srv.isActive
                ? "border-[#EAE4D8] bg-white"
                : "border-dashed border-[#D8CFC0] bg-[#F3EFE7]/60 opacity-80"
            }`}
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <span className="rounded-full bg-[#F3EFE7] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5F745B]">
                  {srv.category}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      toggleServiceFeatured(srv.id);
                      pushToast("Updated featured visibility.", "info");
                    }}
                    title="Toggle Featured on Homepage"
                    aria-label="Toggle Featured"
                    className={`rounded-full p-1.5 transition-colors ${
                      srv.isFeatured
                        ? "bg-[#F6EFE2] text-[#8F6327]"
                        : "text-[#5F745B]/50 hover:bg-[#F3EFE7]"
                    }`}
                  >
                    <Star
                      className={`h-3.5 w-3.5 ${srv.isFeatured ? "fill-current" : ""}`}
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      toggleServiceActive(srv.id);
                      pushToast(
                        srv.isActive ? "Service hidden from catalog." : "Service enabled.",
                        "info"
                      );
                    }}
                    title={srv.isActive ? "Hide service" : "Show service"}
                    aria-label="Toggle Active"
                    className="rounded-full p-1.5 text-[#5F745B] hover:bg-[#F3EFE7]"
                  >
                    {srv.isActive ? (
                      <Eye className="h-3.5 w-3.5" />
                    ) : (
                      <EyeOff className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </div>

              <h3 className="mt-3 font-serif text-2xl font-medium text-[#263B32]">
                {srv.name}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#43594F]">
                {srv.tagline}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {srv.deliveryModes.map((m) => (
                  <span
                    key={m}
                    className="rounded-full border border-[#EAE4D8] bg-[#FAF8F2] px-2 py-0.5 text-[10.5px] text-[#43594F]"
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5 flex items-end justify-between border-t border-[#EAE4D8] pt-4">
              <div>
                <p className="font-serif text-2xl font-semibold text-[#263B32]">
                  {formatInr(srv.priceInr)}
                </p>
                <p className="text-[11px] text-[#5F745B]">
                  {formatDurationLong(srv.durationMinutes)}
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => openEdit(srv)}
                  className="inline-flex items-center gap-1 rounded-full border border-[#D8CFC0] px-3 py-1.5 text-xs font-medium text-[#263B32] hover:bg-[#F3EFE7]"
                >
                  <Pencil className="h-3 w-3" />
                  Edit
                </button>
                {services.length > 1 && (
                  <button
                    type="button"
                    onClick={() => {
                      deleteService(srv.id);
                      pushToast(`Removed "${srv.name}".`, "info");
                    }}
                    aria-label={`Delete ${srv.name}`}
                    className="rounded-full border border-[#EAE4D8] p-1.5 text-[#5F745B] hover:border-[#E4C7C2] hover:text-[#7A352E]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? "Edit Service & Pricing" : "Add New Wellness Service"}
        subtitle="Changes apply immediately across the interactive demo."
        maxWidthClass="max-w-2xl"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#263B32]">
                Service Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#D8CFC0] bg-white px-3.5 py-2.5 text-sm text-[#263B32]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#263B32]">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ServiceCategory)}
                className="mt-1.5 w-full rounded-xl border border-[#D8CFC0] bg-white px-3.5 py-2.5 text-sm text-[#263B32]"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#263B32]">
                Price (INR ₹)
              </label>
              <input
                type="number"
                min={0}
                required
                value={priceInr}
                onChange={(e) => setPriceInr(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#D8CFC0] bg-white px-3.5 py-2.5 text-sm text-[#263B32]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#263B32]">
                Duration (Minutes)
              </label>
              <input
                type="number"
                min={15}
                max={480}
                step={15}
                required
                value={durationMinutes}
                onChange={(e) => setDurationMinutes(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#D8CFC0] bg-white px-3.5 py-2.5 text-sm text-[#263B32]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#263B32]">
              Short Tagline
            </label>
            <input
              type="text"
              required
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#D8CFC0] bg-white px-3.5 py-2.5 text-sm text-[#263B32]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#263B32]">
              Description
            </label>
            <textarea
              rows={3}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[#D8CFC0] bg-white px-3.5 py-2.5 text-sm text-[#263B32]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#263B32]">
              What&apos;s Included (one item per line)
            </label>
            <textarea
              rows={3}
              value={includesText}
              onChange={(e) => setIncludesText(e.target.value)}
              placeholder={"Focused reflection\nStructured next steps"}
              className="mt-1.5 w-full rounded-xl border border-[#D8CFC0] bg-white px-3.5 py-2.5 text-sm text-[#263B32]"
            />
          </div>

          <div>
            <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#263B32]">
              Delivery Formats
            </span>
            <div className="mt-2 flex flex-wrap gap-2">
              {ALL_MODES.map((mode) => {
                const active = modes.includes(mode);
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => handleToggleMode(mode)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? "border-[#263B32] bg-[#263B32] text-[#FAF8F2]"
                        : "border-[#D8CFC0] bg-white text-[#43594F]"
                    }`}
                  >
                    {mode}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap gap-5 pt-1 text-xs text-[#263B32]">
            <label className="flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                checked={isFeatured}
                onChange={(e) => setIsFeatured(e.target.checked)}
                className="h-4 w-4 accent-[#263B32]"
              />
              Feature on Homepage
            </label>
            <label className="flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
                className="h-4 w-4 accent-[#263B32]"
              />
              Visible in Services & Booking
            </label>
          </div>

          {formError && (
            <p className="rounded-xl border border-[#E4C7C2] bg-[#FAF2F1] px-4 py-2.5 text-xs text-[#7A352E]">
              {formError}
            </p>
          )}

          <div className="flex justify-end gap-2 border-t border-[#EAE4D8] pt-4">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="rounded-full border border-[#D8CFC0] px-5 py-2 text-xs font-medium text-[#263B32]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-full bg-[#263B32] px-6 py-2 text-xs font-medium text-[#FAF8F2]"
            >
              {editingId ? "Save Changes" : "Create Service"}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
