import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { decode } from "next-auth/jwt";

export async function middleware(request: NextRequest) {
  const encodedToken =
    request.cookies.get("next-auth.session-token")?.value ||
    request.cookies.get("__Secure-next-auth.session-token")?.value

  const token = await decode({
    token: encodedToken,
    secret: process.env.AUTH_SECRET!,
  })

  const { pathname } = request.nextUrl

  const protectedRoutes = [
    "/cart",
    "/checkout",
    "/account",
    "/allorders",
    "/changepassword",
    "/wishlist",
  ]
  const inverseProtectedRoutes = [
    "/login",
    "/register",
    "/forgotpassword",
    "/resetpassword",
    "/resetpasswordcode",
  ]

  if (token && inverseProtectedRoutes.includes(pathname)) {
    return NextResponse.redirect(new URL("/", request.url))
  }
  if (!token && protectedRoutes.includes(pathname)) {
    return NextResponse.redirect(new URL("/login", request.url))
  }
}

export const config = {
    matcher: [
        "/cart",
        "/checkout",
        "/account",
        "/allorders",
        "/changepassword",
        "/wishlist",
        "/login",
        "/register",
        "/forgotpassword",
        "/resetpassword",
        "/resetpasswordcode"
    ]

}