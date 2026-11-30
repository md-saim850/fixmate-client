
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

export async function middleware(request: NextRequest) {
  const sessionCookie = getSessionCookie(request);
  const { pathname } = request.nextUrl;

  const isAuthPage =
    pathname === "/sign-in" || pathname === "/sign-up";

  if (!sessionCookie) {
    if (!isAuthPage) {
      return NextResponse.redirect(new URL("/sign-in", request.url));
    }

    return NextResponse.next();
  }

  if (isAuthPage) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  if (pathname.startsWith("/dashboard")) {
    const response = await fetch(
      `${request.nextUrl.origin}/api/auth/get-session`,
      {
        headers: {
          cookie: request.headers.get("cookie") || "",
        },
        cache: "no-store",
      }
    );

    if (!response.ok) {
      return NextResponse.redirect(new URL("/sign-in", request.url));
    }

    const session = await response.json();
    const role = session?.user?.role;

    const isCustomerDashboard =
      pathname.startsWith("/dashboard/customer");

    const isTechnicianDashboard =
      pathname.startsWith("/dashboard/technician");

    const isAdminDashboard =
      pathname.startsWith("/dashboard/admin");

    if (
      (role === "customer" &&
        (isTechnicianDashboard || isAdminDashboard)) ||
      (role === "technician" &&
        (isCustomerDashboard || isAdminDashboard)) ||
      (role === "admin" &&
        (isCustomerDashboard || isTechnicianDashboard))
    ) {
      return NextResponse.redirect(new URL("/", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/sign-in",
    "/sign-up",
    "/dashboard/:path*",
  ],
};
