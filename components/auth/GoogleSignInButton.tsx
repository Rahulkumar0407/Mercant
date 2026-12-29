"use client";

import { useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import styles from "@/components/auth/auth.module.css";

export type AuthAccountType = "buyer" | "merchant";

const ACCOUNT_TYPES: { value: AuthAccountType; label: string; desc: string }[] = [
  {
    value: "buyer",
    label: "I'm a shopper",
    desc: "Discover products and shop within your own rules.",
  },
  {
    value: "merchant",
    label: "I run a business",
    desc: "Sell smarter and manage orders and AI buyers.",
  },
];

function safeNextPath(raw: string | null | undefined, fallback: string): string {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//") || raw.includes("\\")) {
    return fallback;
  }
  return raw;
}

function GoogleMark() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

export function GoogleSignInButton({
  nextPath,
  label = "Continue with Google",
  initialError = "",
  showRoleSelector = false,
  role,
  onRoleChange,
}: {
  nextPath?: string | null;
  label?: string;
  initialError?: string;
  showRoleSelector?: boolean;
  role?: AuthAccountType;
  onRoleChange?: (next: AuthAccountType) => void;
}) {
  const [internalRole, setInternalRole] = useState<AuthAccountType>("buyer");
  const activeRole = role ?? internalRole;
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(initialError);

  function selectRole(next: AuthAccountType) {
    if (onRoleChange) onRoleChange(next);
    else setInternalRole(next);
  }

  async function handleGoogleSignIn() {
    if (loading) return;
    setLoading(true);
    setError("");

    try {
      const supabase = createClient();
      const defaultDest = activeRole === "merchant" ? "/dashboard" : "/products";
      const target = safeNextPath(nextPath, defaultDest);
      const redirectTo = `${window.location.origin}/auth/callback?next=${encodeURIComponent(target)}`;

      const { error: oauthError } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo,
          queryParams: { prompt: "select_account" },
        },
      });

      if (oauthError) {
        setError("We couldn't start Google sign-in right now. Please try again.");
        setLoading(false);
      }
    } catch {
      setError("Network error while connecting to Google. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className={styles.formStack}>
      {showRoleSelector && (
        <div className={styles.field}>
          <span className={styles.label} id="role-group-label">
            How will you use Mercant?
          </span>
          <div className={styles.roleGrid} role="group" aria-labelledby="role-group-label">
            {ACCOUNT_TYPES.map(({ value, label: roleLabel, desc }) => {
              const selected = activeRole === value;
              return (
                <button
                  key={value}
                  type="button"
                  data-role={value}
                  onClick={() => selectRole(value)}
                  aria-pressed={selected}
                  className={`${styles.roleCard} ${selected ? styles.roleCardSelected : ""}`}
                >
                  <span className={styles.roleCardDot} aria-hidden="true">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <span className={styles.roleTitle}>{roleLabel}</span>
                  <span className={styles.roleDesc}>{desc}</span>
                </button>
              );
            })}
          </div>
          {activeRole === "merchant" && (
            <p className="mt-2 text-[12.5px] leading-snug text-[#15151D]/70">
              New Google accounts start with buyer access; merchant owner permissions are provisioned by an admin.
            </p>
          )}
        </div>
      )}

      <button
        type="button"
        onClick={() => void handleGoogleSignIn()}
        disabled={loading}
        className="inline-flex h-13 w-full cursor-pointer items-center justify-center gap-3 rounded-full border border-[#15151D]/20 bg-white px-6 text-[15px] font-semibold text-[#15151D] shadow-[0_6px_18px_-10px_rgba(21,21,29,0.28)] transition-all duration-150 hover:border-[#15151D]/40 hover:bg-[#FAF5EA] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15151D] disabled:cursor-not-allowed disabled:opacity-65 dark:border-[#FAF5EA]/25 dark:bg-[#1A1B24] dark:text-[#FAF5EA] dark:hover:bg-[#232532] dark:focus-visible:outline-[#FFD84D]"
      >
        {loading ? (
          <Loader2 className="size-5 animate-spin" aria-hidden="true" />
        ) : (
          <GoogleMark />
        )}
        <span>{loading ? "Redirecting to Google…" : label}</span>
      </button>

      {error && (
        <p role="alert" className={styles.alertError}>
          {error}
        </p>
      )}
    </div>
  );
}
