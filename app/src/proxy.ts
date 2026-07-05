import { NextResponse, type NextRequest } from "next/server";

const PUBLIC_FILE = /\.(.*)$/;

function isAssetPath(pathname: string) {
  return (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/favicon") ||
    pathname.startsWith("/robots.txt") ||
    pathname.startsWith("/sitemap.xml") ||
    pathname.startsWith("/og-image") ||
    PUBLIC_FILE.test(pathname)
  );
}

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const host = request.headers.get("host")?.split(":")[0].toLowerCase() ?? "";
  const pathname = url.pathname;

  if (host === "www.arclite.ink") {
    url.hostname = "arclite.ink";
    return NextResponse.redirect(url, 308);
  }

  if (isAssetPath(pathname)) {
    return NextResponse.next();
  }

  if (host === "app.arclite.ink" && !pathname.startsWith("/app")) {
    url.pathname = pathname === "/" ? "/app" : `/app${pathname}`;
    return NextResponse.rewrite(url);
  }

  if (host === "docs.arclite.ink" && !pathname.startsWith("/docs")) {
    url.pathname = pathname === "/" ? "/docs" : `/docs${pathname}`;
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/((?!api).*)",
};
