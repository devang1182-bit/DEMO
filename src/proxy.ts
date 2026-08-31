import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const currentUser = request.cookies.get("currentUser")?.value;
  const pathname = request.nextUrl.pathname;

  const isAuthenticated = !!currentUser;
  const isProtectedPath = pathname.startsWith("/dashboard");

  const isAuthPath =
    pathname.startsWith("/auth/sign-in") ||
    pathname.startsWith("/auth/sign-up");

  const isRootPath = pathname === "/";

  if (!isAuthenticated && isProtectedPath) {
    return NextResponse.redirect(new URL("/auth/sign-in", request.url));
  }

    if (isAuthenticated && (isAuthPath || isRootPath)) {
    return NextResponse.redirect(
      new URL("/dashboard", request.url)
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/:path*"],
};
