import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

function getEnvVar(key: string): string {
  // OpenNext copies env vars to process.env in nodejs_compat mode
  return (process.env[key] || '').trim();
}

export async function middleware(request: NextRequest) {
  // Expose the pathname to the root layout so it can render the correct
  // <html lang> and default metadata for /en pages.
  request.headers.set('x-pathname', request.nextUrl.pathname);

  // Canonical domain migration: send the legacy workers.dev host to the
  // custom domain, preserving path and query string.
  if (request.nextUrl.hostname === 'ryusei-tsukamoto-portfolio.rb18vcarb.workers.dev') {
    const url = request.nextUrl.clone();
    url.protocol = 'https:';
    url.hostname = 'ryusei-tsukamoto.meteora-cs.com';
    url.port = '';
    return NextResponse.redirect(url, 301);
  }

  // Keep the previous matcher exclusions for the Supabase session refresh
  // below; the matcher itself now covers every path so the redirect above
  // also applies to static assets.
  if (
    /^\/(?:_next\/static|_next\/image|favicon\.ico|portfolio)/.test(request.nextUrl.pathname) ||
    /\.(?:svg|png|jpg|jpeg|gif|webp)$/.test(request.nextUrl.pathname)
  ) {
    return NextResponse.next({ request });
  }

  let supabaseResponse = NextResponse.next({ request });

  const supabaseUrl = getEnvVar('NEXT_PUBLIC_SUPABASE_URL');
  const supabaseAnonKey = getEnvVar('NEXT_PUBLIC_SUPABASE_ANON_KEY');

  if (!supabaseUrl || !supabaseAnonKey) {
    return supabaseResponse;
  }

  try {
    const supabase = createServerClient(
      supabaseUrl,
      supabaseAnonKey,
      {
        cookies: {
          getAll() {
            return request.cookies.getAll();
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
            supabaseResponse = NextResponse.next({ request });
            cookiesToSet.forEach(({ name, value, options }) =>
              supabaseResponse.cookies.set(name, value, options)
            );
          },
        },
      }
    );

    // Refresh session if expired
    await supabase.auth.getUser();
  } catch (error) {
    console.error('[middleware] Supabase session refresh error:', error);
  }

  return supabaseResponse;
}

export const config = {
  matcher: ['/:path*'],
};
