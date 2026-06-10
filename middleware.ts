import { NextResponse } from "next/server";

export function middleware(req:any){

  const userToken = req.cookies.get("session");
  const adminToken = req.cookies.get("admin-session");

  const pathname = req.nextUrl.pathname;

  // Protect ONLY admin routes
  if(
    pathname.startsWith("/admin") &&
    pathname !== "/admin/login" &&
    !adminToken
  ){
    return NextResponse.redirect(
      new URL("/admin/login",req.url)
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher:[
    "/admin/:path*"
  ],
};

