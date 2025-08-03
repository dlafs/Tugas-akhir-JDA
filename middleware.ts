import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const token = req.cookies.get("token");

  const isLoginPage = req.nextUrl.pathname.startsWith("/login");
  const isDashboard = req.nextUrl.pathname.startsWith("/dashboard");

  // Jika user belum login dan mencoba ke dashboard → redirect ke login
  if (!token && isDashboard) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // Jika user sudah login dan mencoba buka /login → redirect ke dashboard
  if (token && isLoginPage) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard", "/login"], // yang di cek middleware
};
