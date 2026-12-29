// app/register/page.tsx — Google-only account creation with Shopper / Business selection

"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { AuthShell } from "@/components/auth/AuthShell";
import { GoogleSignInButton, type AuthAccountType } from "@/components/auth/GoogleSignInButton";

function RegisterContent() {
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next");
  const initialRole: AuthAccountType =
    searchParams.get("role") === "merchant" || nextPath?.startsWith("/dashboard")
      ? "merchant"
      : "buyer";
  const [accountType, setAccountType] = useState<AuthAccountType>(initialRole);

  return (
    <AuthShell
      mode="register"
      hideModeSwitch
      role={accountType}
      title="Good things start here."
      subtitle="Choose how you'll use Mercant and continue with Google."
      footer={
        <>
          Already have an account? <Link href={`/login?role=${accountType}`}>Sign in</Link>
        </>
      }
    >
      <GoogleSignInButton
        nextPath={nextPath}
        label="Continue with Google"
        showRoleSelector
        role={accountType}
        onRoleChange={setAccountType}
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
