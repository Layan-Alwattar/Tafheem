import { NextResponse, type NextRequest } from 'next/server';
import { LOCALE_HEADER, urlLocale } from '@/i18n/config';

/**
 * Surah pages take their language from the URL:
 *   /quran-reader/2     -> English
 *   /ar/quran-reader/2  -> Arabic
 * We hand that to the server components in a request header (see getLocale), so <html lang dir>,
 * the header, the dictionary and the page all agree, whatever the locale cookie says.
 *
 * Next.js 16 renamed this file convention: rename the file to proxy.ts (the default export keeps working).
 */
export default function middleware(request: NextRequest) {
  const locale = urlLocale(request.nextUrl.pathname);
  if (!locale) return NextResponse.next();

  const headers = new Headers(request.headers);
  headers.set(LOCALE_HEADER, locale);
  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: ['/quran-reader/:surah(\\d+)/:path*', '/ar/quran-reader/:surah(\\d+)/:path*'],
};
