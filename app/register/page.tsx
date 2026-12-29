// app/register/page.tsx — Google-only account creation (zero client role self-assignment)

"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { AuthShell } from "@/components/auth/AuthShell";
import { GoogleSignInButton } from "@/components/auth/GoogleSignInButton";

function RegisterContent() {
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next");

  return (
    <AuthShell
      mode="register"
      hideModeSwitch
      role="buyer"
      title="Good things start here."
      subtitle="Create your Mercant account in one click with Google."
      footer={
        <>
          Already have an account? <Link href="/login">Sign in</Link>
        </>
      }
    >
      <GoogleSignInButton
        nextPath={nextPath}
        label="Continue with Google"
      />
    </AuthShell>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={null}>
      <RegisterContent />
    </Suspense>
  );
}
