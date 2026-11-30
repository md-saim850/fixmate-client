
"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, User } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "How it works" },
];

interface MobileNavigationProps {
  user?: {
    name?: string | null;
    email?: string;
    image?: string | null;
    avatar?: string | null;
    role?: string;
  } | null;
}

export default function MobileNavigation({
  user,
}: MobileNavigationProps) {
  const [isOpen, setIsOpen] = useState(false);

  const dashboardPath =
    user?.role === "admin"
      ? "/dashboard/admin"
      : user?.role === "technician"
        ? "/dashboard/technician"
        : "/dashboard/customer";

  return (
    <div className="md:hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        className="grid size-10 place-items-center rounded-lg text-slate-700 hover:bg-green-50"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {isOpen && (
        <div className="absolute left-0 top-full w-full border-t border-green-100 bg-white shadow-lg">
          <nav className="container-shell grid gap-1 py-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-green-50"
              >
                {link.label}
              </Link>
            ))}

            {user ? (
              <>
                <Link
                  href={dashboardPath}
                  onClick={() => setIsOpen(false)}
                  className="my-2 flex items-center gap-3 border-t border-green-100 pt-4"
                >
                  {user.image || user.avatar ? (
                    <img
                      src={user.image || user.avatar || ""}
                      alt={user.name || "Profile"}
                      className="size-10 rounded-full border border-green-100 object-cover"
                    />
                  ) : (
                    <span className="grid size-10 place-items-center rounded-full bg-green-100 text-green-700">
                      <User size={20} />
                    </span>
                  )}

                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-800">
                      {user.name || "My Account"}
                    </p>
                    <p className="truncate text-xs text-slate-500">
                      {user.email}
                    </p>
                  </div>
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/sign-in"
                  onClick={() => setIsOpen(false)}
                  className="px-3 py-2.5 text-sm font-semibold text-green-700"
                >
                  Sign in
                </Link>

                <Link
                  href="/sign-up"
                  onClick={() => setIsOpen(false)}
                  className="mx-3 rounded-xl bg-green-600 px-5 py-2.5 text-center text-sm font-semibold text-white hover:bg-green-700"
                >
                  Get started
                </Link>
              </>
            )}
          </nav>
        </div>
      )}
    </div>
  );
}
