import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const VERIFIED_KEY = "thaiyo-age-verified";

export function proxy(request: NextRequest) {
  if (request.cookies.get(VERIFIED_KEY)?.value !== "true") {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/main/:path*", "/traceability/:path*", "/product-info/:path*"],
};
