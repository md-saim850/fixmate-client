
"use client";

import { useState } from "react";
import { Menu } from "lucide-react";

import DashboardSidebar from "./DashboardSidebar";
import type { DashboardUser } from "@/types/dashboard";

export default function DashboardShell({
  user,
  children,
}: {
  user: DashboardUser;
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f7faf8] lg:flex">

      {/* Sidebar */}
      <DashboardSidebar
        user={user}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="min-w-0 flex-1">

        {/* Mobile Header */}
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-gray-200 bg-white px-4 lg:hidden">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open dashboard menu"
            aria-expanded={sidebarOpen}
            className="rounded-lg p-2 text-gray-700 transition hover:bg-gray-100"
          >
            <Menu size={26} />
          </button>

          <h1 className="text-lg font-bold text-gray-900">
            Fix<span className="text-emerald-600">Mate</span>
          </h1>
        </header>

        {/* Main Content */}
        <main className="mx-auto max-w-[1600px] p-4 sm:p-6 lg:p-8">
          {children}
        </main>

      </div>
    </div>
  );
}
  