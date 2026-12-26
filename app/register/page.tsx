// app/register/page.tsx — Create account (buyer / merchant)

"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { AuthShell } from "@/components/auth/AuthShell";
import { PasswordInput } from "@/components/auth/PasswordInput";
import styles from "@/components/auth/auth.module.css";

// Account types map to the roles stored in Supabase Auth user metadata:
//  - Merchant -> "owner" (merchant dashboard access)
//  - Buyer    -> "viewer" (buyer experience; owner/admin are merchant roles)
const ACCOUNT_TYPES = [
  {
    value: "buyer",
    label: "I'm a shopper",
    desc: "Discover products and shop within your own rules.",
  },
  {
    value: "merchant",
    label: "I run a business",
    desc: "Sell smarter and become discoverable to AI buyers.",
  },
] as const;

function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialRole = searchParams.get("role") === "merchant" ? "merchant" : "buyer";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [accountType, setAccountType] = useState<"buyer" | "merchant">(initialRole);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    setError("");
    setNotice("");

    const supabase = createClient();
    const metadataRole = accountType === "merchant" ? "owner" : "viewer";

    const { data, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { role: metadataRole } },
    });

    if (authError) {
      const msg = authError.message.toLowerCase();
      if (msg.includes("already registered") || msg.includes("already been registered")) {
        setError("This email is already registered. Try signing in instead.");
      } else {
        setError(authError.message);
      }
      setLoading(false);
      return;
    }

    // Safety net: if email confirmation is enabled, no session is returned.
    if (!data.session) {
      setNotice("Account created. Check your email to confirm your address, then sign in.");
      setLoading(false);
      return;
    }

    router.push(accountType === "merchant" ? "/dashboard" : "/products");
    router.refresh();
  }

  return (
    <AuthShell
      mode="register"
      role={accountType}
      title="Good things start here."
      subtitle="A better way to buy and sell."
      footer={
        <>
          Already have an account? <Link href="/login">Sign in</Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className={styles.formStack}>
        <div className={styles.field}>
          <span className={styles.label} id="role-group-label">
            How will you use Mercant?
          </span>
          <div className={styles.roleGrid} role="group" aria-labelledby="role-group-label">
            {ACCOUNT_TYPES.map(({ value, label, desc }) => {
              const selected = accountType === value;
              return (
                <button
                  key={value}
                  type="button"
                  data-role={value}
                  onClick={() => setAccountType(value)}
                  aria-pressed={selected}
                  className={`${styles.roleCard} ${selected ? styles.roleCardSelected : ""}`}
                >
                  <span className={styles.roleCardDot} aria-hidden="true">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <span className={styles.roleTitle}>{label}</span>
                  <span className={styles.roleDesc}>{desc}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className={styles.field}>
          <label htmlFor="email" className={styles.label}>
            Email address
          </label>
          <input
            id="email"
            type="email"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            className={styles.input}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="password" className={styles.label}>
            Password
          </label>
          <PasswordInput
            id="password"
            value={password}
            onChange={setPassword}
            placeholder="At least 6 characters"
            autoComplete="new-password"
            minLength={6}
          />
        </div>

        {error && (
          <p role="alert" className={styles.alertError}>
            {error}
          </p>
        )}

        {notice && (
          <p role="status" className={styles.alertSuccess}>
            <span className={styles.sealBadge} aria-hidden="true">
              <Check size={14} strokeWidth={3} />
            </span>
            <span>{notice}</span>
          </p>
        )}

        <button type="submit" disabled={loading} className={styles.submitBtn}>
          <span>{loading ? "Creating account…" : "Create account"}</span>
          <span className={styles.submitArrow} aria-hidden="true">
            <ArrowRight size={18} strokeWidth={2.2} />
          </span>
        </button>
      </form>
    </AuthShell>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={null}>
      <RegisterForm />
    </Suspense>
  );
}
