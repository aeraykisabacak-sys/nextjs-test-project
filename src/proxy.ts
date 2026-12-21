import { NextResponse, type NextRequest } from "next/server";

const locales = ["en", "tr"];
const defaultLocale = "en";

// Dil önekli olmayan istekleri (ör. "/") seçili dile yönlendirir.
// Kullanıcı daha önce dil seçtiyse cookie'den, yoksa varsayılan İngilizce.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = locales.some(
    (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`),
  );
  if (hasLocale) return;

  const saved = request.cookies.get("NEXT_LOCALE")?.value;
  const locale = saved && locales.includes(saved) ? saved : defaultLocale;

  request.nextUrl.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // _next, api ve uzantılı dosyalar (favicon, svg vb.) hariç
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
