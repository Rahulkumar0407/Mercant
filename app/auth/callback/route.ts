import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

/**
 * Only permit relative in-app redirect targets to prevent open redirects.
 */
function safeNextPath(raw: string | null): string {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//") || raw.includes("\\")) {
    return "/products";
  }
  return raw;
}

function resolveOrigin(request: NextRequest): string {
  const { origin } = request.nextUrl;
  const forwardedHost = request.headers.get("x-forwarded-host");
  const isLocalEnv = process.env.NODE_ENV === "development";
  if (!isLocalEnv && forwardedHost) {
    const proto = request.headers.get("x-forwarded-proto") ?? "https";
    return `${proto}://${forwardedHost}`;
  }
  return origin;
}

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const redirectOrigin = resolveOrigin(request);
  const code = searchParams.get("code");
  const oauthError = searchParams.get("error");
  const nextPath = safeNextPath(searchParams.get("next"));

  if (oauthError) {
    const safeCode = oauthError === "access_denied" ? "access_denied" : "oauth_failed";
    return NextResponse.redirect(`${redirectOrigin}/login?error=${safeCode}`);
  }

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      return NextResponse.redirect(`${redirectOrigin}${nextPath}`);
    }
  }

  return NextResponse.redirect(`${redirectOrigin}/login?error=link_expired`);
}
