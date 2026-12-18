import { NextResponse } from "next/server";

export function middleware() {
  return NextResponse.json(
    {
      error: "Sistem güvenlik açığı nedeniyle geçici olarak kapalıdır.",
    },
    { status: 503 }
  );
}

export const config = {
  matcher: ["/api/:path*"],
};

