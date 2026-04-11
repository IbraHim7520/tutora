import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import authClient from "./lib/auth-client";

// Protected routes
const protectedPaths = [
  "/dashboard",
  "/dashboard/categories",
  "/dashboard/manage-bookings",
  "/dashboard/manage-users",
  "/dashboard/create-sessions",
  "/dashboard/my-sessions",
  "/dashboard/ratings",
  "/dashboard/my-bookings",
  "/dashboard/reviews",
];

export async function proxy(request: NextRequest) {
  const session = await authClient.getSession();

  const currentPath = request.nextUrl.pathname;

  if (currentPath.startsWith("/verify-email")) {
    return NextResponse.next();
  }

  const isProtected = protectedPaths.some((route) =>
    currentPath.startsWith(route)
  );
  if (isProtected && !session) {
    const loginUrl = new URL("/login", request.url);

    loginUrl.searchParams.set("callbackUrl", currentPath);

    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};