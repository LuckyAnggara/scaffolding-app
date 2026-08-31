import { auth } from "@/auth"
import { NextResponse } from "next/server"

export default auth((req) => {
  const { nextUrl } = req
  const isLoggedIn = !!req.auth
  const isOnLogin = nextUrl.pathname.startsWith("/login")
  const isOnProtected = nextUrl.pathname.startsWith("/dashboard")

  // Belum login & akses halaman protected → paksa ke /login
  if (isOnProtected && !isLoggedIn) {
    return NextResponse.redirect(new URL("/login", nextUrl))
  }

  // Sudah login & akses halaman login → paksa ke /dashboard
  if (isOnLogin && isLoggedIn) {
    return NextResponse.redirect(new URL("/dashboard", nextUrl))
  }

  return NextResponse.next()
})

export const config = {
  matcher: [
    // Exclude API routes, static files, image optimizations, dan file statis
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.png$).*)",
  ],
}
