"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { AuthShell } from "@/components/auth/AuthShell";
import { PasswordInput } from "@/components/auth/PasswordInput";
import styles from "@/components/auth/auth.module.css";

export default function ResetPasswordPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (loading) return;
    setError("");

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match. Please check and try again.");
      return;
    }

    setLoading(true);
    try {
      const supabase = createClient();
      const { error: updateError } = await supabase.auth.updateUser({ password });
      if (updateError) {
        setError("Your reset session may have expired. Request a new link from forgot password.");
        setLoading(false);
        return;
      }
      setDone(true);
      setTimeout(() => {
        router.push("/login");
        router.refresh();
      }, 900);
    } catch {
      setError("Network error while updating your password. Please try again.");
      setLoading(false);
    }
  }

  return (
    <AuthShell
      mode="login"
      hideModeSwitch
      title="Choose a new password."
      subtitle="Pick something strong that you haven't used before."
      footer={
        <>
          Need a new link? <Link href="/forgot-password">Request reset email</Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className={styles.formStack}>
        <div className={styles.field}>
          <label htmlFor="new-password" className={styles.label}>
            New password
          </label>
          <PasswordInput
            id="new-password"
            value={password}
            onChange={setPassword}
            placeholder="At least 6 characters"
            autoComplete="new-password"
            minLength={6}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="confirm-password" className={styles.label}>
            Confirm new password
          </label>
          <PasswordInput
            id="confirm-password"
            value={confirm}
            onChange={setConfirm}
            placeholder="Re-enter your new password"
            autoComplete="new-password"
            minLength={6}
          />
        </div>

        {error && (
          <p role="alert" className={styles.alertError}>
            {error}
          </p>
        )}

        {done && (
          <p role="status" className={styles.alertSuccess}>
            <span className={styles.sealBadge} aria-hidden="true">
              <Check size={14} strokeWidth={3} />
            </span>
            <span>Password updated. Returning to sign in…</span>
          </p>
        )}

        <button type="submit" disabled={loading || done} className={styles.submitBtn}>
          <span>{loading ? "Updating…" : done ? "Updated" : "Update password"}</span>
          <span className={styles.submitArrow} aria-hidden="true">
            <ArrowRight size={18} strokeWidth={2.2} />
          </span>
        </button>
      </form>
    </AuthShell>
  );
}
