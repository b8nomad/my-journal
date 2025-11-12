import { NextRequest, NextResponse } from "next/server";
import { returnRole } from "./app/actions/auth/return-role.action";
import { getSessionCache } from "cache-db";

export async function proxy(request: NextRequest) {
  const sessionId = request.cookies.get("sessionId");
  const sessionData = await getSessionCache(sessionId?.value || "");
  const isAuthenticated = sessionData !== null;
  const cacheUserData = request.cookies.set(
    "user",
    sessionData ? JSON.stringify(sessionData) : ""
  );

  if (
    !isAuthenticated &&
    (request.nextUrl.pathname.startsWith("/dashboard") ||
      request.nextUrl.pathname.startsWith("/admin"))
  ) {
    return NextResponse.redirect(new URL("/auth/sign-in", request.url));
  }

  const url = request.nextUrl.clone();

  if (!isAuthenticated && !url.pathname.startsWith("/auth")) {
    url.pathname = "/auth/sign-in";
    return NextResponse.redirect(url);
  }

  if (isAuthenticated && url.pathname.startsWith("/auth")) {
    url.pathname = "/dashboard";
    return NextResponse.redirect(url);
  }

  const userRole = await returnRole(request.cookies.get("session")?.value!);

  if (
    (url.pathname.startsWith("/admin") && userRole !== "ADMIN") ||
    (url.pathname.startsWith("/dashboard") && userRole !== "USER")
  ) {
    url.pathname = `/${userRole === "ADMIN" ? "admin" : "dashboard"}`;
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/dashboard/:path*", "/auth/:path*"],
};
