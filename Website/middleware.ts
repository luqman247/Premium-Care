import { NextResponse, type NextRequest } from "next/server";

/**
 * The image admin (/media) and its API have no login and are for local use only.
 * In production, only the public image route is reachable.
 */
export function middleware(request: NextRequest) {
  if (process.env.NODE_ENV !== "production") return NextResponse.next();
  if (request.nextUrl.pathname.startsWith("/api/dam/image/")) {
    return NextResponse.next();
  }
  return new NextResponse("Not found", { status: 404 });
}

export const config = {
  matcher: ["/media/:path*", "/api/dam/:path*"],
};
