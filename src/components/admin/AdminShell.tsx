"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CalendarDays,
  Clock,
  ExternalLink,
  LayoutDashboard,
  ListChecks,
  LogOut,
  Menu,
  RotateCcw,
  Sparkles,
  X,
} from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { useWellnessStore } from "@/lib/store/wellness-store";
import { AdminOverview } from "./AdminOverview";
import { AdminCalendar } from "./AdminCalendar";
import { AdminBookings } from "./AdminBookings";
import { AdminServices } from "./AdminServices";
import { AdminAvailability } from "./AdminAvailability";

type AdminTab =
  | "overview"
  | "calendar"
  | "bookings"
  | "services"
  | "availability";

const NAV_ITEMS: Array<{
  id: AdminTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "calendar", label: "Calendar", icon: CalendarDays },
  { id: "bookings", label: "Bookings", icon: ListChecks },
  { id: "services", label: "Services & Pricing", icon: Sparkles },
  { id: "availability", label: "Availability", icon: Clock },
];

export function AdminShell({ onSignOut }: { onSignOut: () => void }) {
  const { resetDemoData } = useWellnessStore();
  const [tab, setTab] = useState<AdminTab>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const activeTitle =
    NAV_ITEMS.find((i) => i.id === tab)?.label ?? "Overview";

  return (
    <div className="flex min-h-screen bg-[#FAF8F2]">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-[#EAE4D8] bg-[#263B32] text-[#EAE4D8] lg:flex">
        <div className="border-b border-[#879B83]/25 px-6 py-6">
          <Link href="/">
            <Logo variant="light" />
          </Link>
          <p className="mt-3 inline-flex rounded-full border border-[#879B83]/40 bg-[#1B2B24] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C9D6C6]">
            Demo Admin Sandbox
          </p>
        </div>

        <nav className="flex-1 space-y-1 p-4" aria-label="Admin navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#FAF8F2] text-[#263B32]"
                    : "text-[#EAE4D8]/80 hover:bg-[#1B2B24] hover:text-white"
                }`}
              >
                <Icon
                  className={`h-4 w-4 ${active ? "text-[#5F745B]" : "text-[#879B83]"}`}
                />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="space-y-1.5 border-t border-[#879B83]/25 p-4">
          <Link
            href="/"
            className="flex w-full items-center gap-2.5 rounded-xl px-4 py-2 text-xs font-medium text-[#C9D6C6] hover:bg-[#1B2B24] hover:text-white"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            View Live Demo Site
          </Link>
          <button
            type="button"
            onClick={resetDemoData}
            className="flex w-full items-center gap-2.5 rounded-xl px-4 py-2 text-xs font-medium text-[#C9D6C6] hover:bg-[#1B2B24] hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Sample Data
          </button>
          <button
            type="button"
            onClick={onSignOut}
            className="flex w-full items-center gap-2.5 rounded-xl px-4 py-2 text-xs font-medium text-[#EAE4D8]/75 hover:bg-[#1B2B24] hover:text-white"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#1B2B24]/50"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 flex w-72 flex-col bg-[#263B32] text-[#EAE4D8] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#879B83]/25 px-5 py-5">
              <Logo variant="light" compact />
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                aria-label="Close admin menu"
                className="rounded-full p-2 text-[#EAE4D8]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 space-y-1 p-4">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setTab(item.id);
                      setSidebarOpen(false);
                    }}
                    className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium ${
                      active
                        ? "bg-[#FAF8F2] text-[#263B32]"
                        : "text-[#EAE4D8]/85 hover:bg-[#1B2B24]"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </button>
                );
              })}
            </nav>
            <div className="space-y-1 border-t border-[#879B83]/25 p-4">
              <Link
                href="/"
                className="flex items-center gap-2.5 rounded-xl px-4 py-2 text-xs text-[#C9D6C6]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                View Live Demo Site
              </Link>
              <button
                type="button"
                onClick={() => {
                  resetDemoData();
                  setSidebarOpen(false);
                }}
                className="flex w-full items-center gap-2.5 rounded-xl px-4 py-2 text-xs text-[#C9D6C6]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Sample Data
              </button>
              <button
                type="button"
                onClick={onSignOut}
                className="flex w-full items-center gap-2.5 rounded-xl px-4 py-2 text-xs text-[#EAE4D8]/80"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign Out
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-18 items-center justify-between gap-4 border-b border-[#EAE4D8] bg-[#FAF8F2]/92 px-4 py-4 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin menu"
              className="rounded-full border border-[#D8CFC0] bg-white p-2 text-[#263B32] lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div>
              <h1 className="font-serif text-2xl font-medium leading-none text-[#263B32] sm:text-3xl">
                {activeTitle}
              </h1>
              <p className="mt-1 hidden text-[11px] text-[#5F745B] sm:block">
                PsychKeys Wellness Center · Interactive Admin Demo (Local Store)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/book"
              className="rounded-full bg-[#263B32] px-4 py-2 text-xs font-medium text-[#FAF8F2] hover:bg-[#1B2B24]"
            >
              Test Booking Flow
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {tab === "overview" && <AdminOverview onNavigate={setTab} />}
          {tab === "calendar" && <AdminCalendar />}
          {tab === "bookings" && <AdminBookings />}
          {tab === "services" && <AdminServices />}
          {tab === "availability" && <AdminAvailability />}
        </main>
      </div>
    </div>
  );
}
