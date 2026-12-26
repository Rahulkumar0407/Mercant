"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { AuthShell } from "@/components/auth/AuthShell";
import styles from "@/components/auth/auth.module.css";

function ForgotPasswordForm() {
  const searchParams = useSearchParams();
  const expired = searchParams.get("expired") === "1";

  const [email, setEmail] = useState("");
  const [error, setError] = useState(
    expired ? "That reset link has expired or was already used. Request a fresh one below." : "",
  );
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    setError("");
    setSent(false);

    try {
      const supabase = createClient();
      const redirectTo = `${window.location.origin}/auth/callback?next=/reset-password`;
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, { redirectTo });
      if (resetError) {
        setError("We couldn't send a reset email right now. Please try again in a moment.");
        setLoading(false);
        return;
      }
      // Always show a non-enumerating confirmation message
      setSent(true);
    } catch {
      setError("Network error while sending reset email. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell
      mode="login"
      hideModeSwitch
      title="Reset password."
      subtitle="We'll email you a secure link to choose a new password."
      footer={
        <>
          Remembered it? <Link href="/login">Back to sign in</Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className={styles.formStack}>
        <div className={styles.field}>
          <label htmlFor="reset-email" className={styles.label}>
            Email address
          </label>
          <input
            id="reset-email"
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

        {error && (
          <p role="alert" className={styles.alertError}>
            {error}
          </p>
        )}

        {sent && (
          <p role="status" className={styles.alertSuccess}>
            <span className={styles.sealBadge} aria-hidden="true">
              <Check size={14} strokeWidth={3} />
            </span>
            <span>If an account exists for that email, a password reset link is on its way.</span>
          </p>
        )}

        <button type="submit" disabled={loading} className={styles.submitBtn}>
          <span>{loading ? "Sending link…" : "Send reset link"}</span>
          <span className={styles.submitArrow} aria-hidden="true">
            <ArrowRight size={18} strokeWidth={2.2} />
          </span>
        </button>
      </form>
    </AuthShell>
  );
}

export default function ForgotPasswordPage() {
  return (
    <Suspense fallback={null}>
      <ForgotPasswordForm />
    </Suspense>
  );
}
