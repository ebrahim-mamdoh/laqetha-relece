import { NextResponse } from "next/server";

export function middleware(req) {
  const { pathname } = req.nextUrl;

  // ✅ DEMO MODE: Allow access to all routes
  // The client-side AuthContext will handle redirects based on localStorage
  // This prevents middleware from blocking access before client-side auth loads
  
  return NextResponse.next();
}

export const config = {
  matcher: ["/chat/:path*", "/onboarding/:path*", "/login", "/register"],
};
