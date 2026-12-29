// app/login/page.tsx — Google-only sign in (Mercant A+)

"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { AuthShell } from "@/components/auth/AuthShell";
import { GoogleSignInButton } from "@/components/auth/GoogleSignInButton";

function friendlyAuthError(code: string | null): string {
  if (!code) return "";
  if (code === "access_denied") return "Google sign-in was cancelled. Click below to try again.";
  if (code === "link_expired") return "Your sign-in link expired or could not be verified. Please try again.";
  if (code === "oauth_failed") return "We couldn't complete Google sign-in. Please try again.";
  return "Sign-in could not be completed. Please try again.";
}

function LoginContent() {
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next");
  const initialError = friendlyAuthError(searchParams.get("error"));

  return (
    <AuthShell
      mode="login"
      hideModeSwitch
      title="Welcome back."
      subtitle="Sign in with your Google account to continue to Mercant."
      footer={
        <>
          New to Mercant? <Link href="/register">Create an account</Link>
        </>
      }
    >
      <GoogleSignInButton
        nextPath={nextPath}
        label="Continue with Google"
        initialError={initialError}
      />
    </AuthShell>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginContent />
    </Suspense>
  );
}
