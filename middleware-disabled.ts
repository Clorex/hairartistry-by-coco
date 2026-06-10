import { NextResponse } from "next/server";

export function middleware(req:any) {
  const userToken = req.cookies.get("session");
  const adminToken = req.cookies.get("admin-session");

  if (
    req.nextUrl.pathname.startsWith("/training") &&
    !userToken
  ) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  if (
    req.nextUrl.pathname.startsWith("/admin") &&
    !adminToken
  ) {
    return NextResponse.redirect(new URL("/admin/login", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/training/:path*", "/admin/:path*"],
};

