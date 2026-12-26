// app/login/page.tsx — Sign in (merchant + buyer share this door)

"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { AuthShell } from "@/components/auth/AuthShell";
import { PasswordInput } from "@/components/auth/PasswordInput";
import styles from "@/components/auth/auth.module.css";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const emailRef = useRef<HTMLInputElement>(null);

  // Desktop keeps autofocus; touch devices skip it so the software
  // keyboard doesn't pop open (and scroll the page) on arrival.
  useEffect(() => {
    if (window.matchMedia("(pointer: fine)").matches) emailRef.current?.focus();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    setError("");
    setSuccess(false);

    const supabase = createClient();
    const { error: authError } = await supabase.auth.signInWithPassword({ email, password });

    if (authError) {
      const msg = authError.message.toLowerCase();
      if (msg.includes("invalid login")) {
        setError("Wrong email or password. Try again.");
      } else if (msg.includes("email not confirmed")) {
        setError("This account still needs email confirmation. Confirm via the email link, then sign in.");
      } else {
        setError(authError.message);
      }
      setLoading(false);
      return;
    }

    setSuccess(true);

    // Role-based routing: owner/admin -> merchant dashboard, everyone else -> buyer storefront.
    const {
      data: { user },
    } = await supabase.auth.getUser();
    const { data: profile } = await supabase.from("profiles").select("role").eq("id", user?.id).single();
    const role = profile?.role ?? "viewer";

    router.push(role === "owner" || role === "admin" ? "/dashboard" : "/products");
    router.refresh();
  }

  return (
    <AuthShell
      mode="login"
      title="Welcome back."
      subtitle="Good to have you here again."
      footer={
        <>
          New to Mercant? <Link href="/register">Create an account</Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className={styles.formStack}>
        <div className={styles.field}>
          <label htmlFor="email" className={styles.label}>
            Email address
          </label>
          <input
            id="email"
            ref={emailRef}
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
          <div className={styles.labelRow}>
            <label htmlFor="password" className={styles.label}>
              Password
            </label>
            <Link href="/forgot-password" className={styles.forgotLink}>
              Forgot password?
            </Link>
          </div>
          <PasswordInput
            id="password"
            value={password}
            onChange={setPassword}
            placeholder="Enter your password"
            autoComplete="current-password"
          />
        </div>

        {error && (
          <p role="alert" className={styles.alertError}>
            {error}
          </p>
        )}

        {success && (
          <p role="status" className={styles.alertSuccess}>
            <span className={styles.sealBadge} aria-hidden="true">
              <Check size={14} strokeWidth={3} />
            </span>
            <span>Signed in. Taking you to Mercant…</span>
          </p>
        )}

        <button type="submit" disabled={loading} className={styles.submitBtn}>
          <span>{loading ? "Signing in…" : "Sign in"}</span>
          <span className={styles.submitArrow} aria-hidden="true">
            <ArrowRight size={18} strokeWidth={2.2} />
          </span>
        </button>
      </form>
    </AuthShell>
  );
}
