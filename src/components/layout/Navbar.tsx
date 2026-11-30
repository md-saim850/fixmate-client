
export const dynamic = "force-dynamic";

import Link from "next/link";
import { Wrench, User } from "lucide-react";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import MobileNavigation from "./MobileNavigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "How it works" },
];

export async function Navbar() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const user = session?.user;

  const dashboardPath =
    user?.role === "admin"
      ? "/dashboard/admin"
      : user?.role === "technician"
        ? "/dashboard/technician"
        : "/dashboard/customer";

  return (
    <header className="sticky top-0 z-40 border-b border-green-100 bg-white/90 backdrop-blur-xl">
      <div className="container-shell flex h-[76px] items-center justify-between">

        <Link href="/" className="flex items-center gap-2.5">
          <span className="grid size-10 place-items-center rounded-xl bg-green-600 text-white">
            <Wrench size={21} />
          </span>

          <span className="text-xl font-extrabold tracking-tight text-slate-900">
            fix<span className="text-green-600">mate</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition hover:text-green-700"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <Link
              href={dashboardPath}
              className="flex items-center gap-3"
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

              <span className="max-w-28 truncate text-sm font-semibold text-slate-700">
                {user.name || "My Account"}
              </span>
            </Link>
          ) : (
            <>
              <Link
                href="/sign-in"
                className="rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-green-50"
              >
                Sign in
              </Link>

              <Link
                href="/sign-up"
                className="rounded-xl bg-green-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-green-700"
              >
                Get started
              </Link>
            </>
          )}
        </div>

        <MobileNavigation user={user} />
      </div>
    </header>
  );
}
