"use client";

import { useEffect, useState } from "react";
import { useSession } from "@/lib/session";
import { createClient } from "@/lib/supabase/client";
import type { NavRole } from "@/lib/navigation";

export function useRole(): { role: NavRole; loading: boolean; email: string | null } {
  const session = useSession();
  const [role, setRole] = useState<NavRole>("buyer");
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState<string | null>(null);

  const sessionKey = session.status === "signed-in" ? session.email : null;

  useEffect(() => {
    let cancelled = false;

    const run = async () => {
      if (session.status === "loading") {
        if (!cancelled) setLoading(true);
        return;
      }

      if (session.status === "signed-out") {
        if (!cancelled) {
          setRole("guest");
          setEmail(null);
          setLoading(false);
        }
        return;
      }

      if (!cancelled) {
        setEmail(session.email);
        setLoading(true);
      }

      try {
        const supabase = createClient();
        const {
          data: { user },
        } = await supabase.auth.getUser();

        if (cancelled) return;

        if (!user) {
          setRole("guest");
          setLoading(false);
          return;
        }

        const { data: profile, error } = await supabase
          .from("profiles")
          .select("role")
          .eq("id", user.id)
          .maybeSingle();

        if (cancelled) return;

        if (error) {
          setRole("buyer");
          setLoading(false);
          return;
        }

        const r = profile?.role;
        let next: NavRole = "buyer";
        if (r === "owner" || r === "admin") next = "merchant";

        setRole(next);
        setLoading(false);
      } catch {
        if (!cancelled) {
          setRole("buyer");
          setLoading(false);
        }
      }
    };

    void run();

    return () => {
      cancelled = true;
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session.status, sessionKey]);

  return { role, loading, email };
}
