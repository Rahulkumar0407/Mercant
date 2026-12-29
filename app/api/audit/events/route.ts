// app/api/audit/events/route.ts - recent audit events (hash-chained trust spine, scoped)

import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { getSessionProfile, isMerchant } from "@/lib/auth";

export const instant = false;

export async function GET(request: NextRequest) {
  const profile = await getSessionProfile();
  if (!profile) {
    return NextResponse.json({ error: "unauthorized", message: "sign in first" }, { status: 401 });
  }

  const rawLimit = parseInt(request.nextUrl.searchParams.get("limit") ?? "50", 10);
  const limit = Number.isFinite(rawLimit) && rawLimit > 0 ? Math.min(rawLimit, 200) : 50;
  const supabase = createAdminClient();

  let query = supabase
    .from("audit_events")
    .select("id, created_at, actor, action, entity_type, entity_id, payload, prev_hash, hash")
    .order("created_at", { ascending: false })
    .limit(limit);

  if (!isMerchant(profile)) {
    query = query.or(`actor.eq.user:${profile.userId},payload->>buyerId.eq.${profile.userId}`);
  } else {
    query = query.or(`actor.eq.user:${profile.userId},payload->>merchantId.eq.${profile.userId},payload->>userId.eq.${profile.userId}`);
  }

  const { data, error } = await query;
  if (error) {
    return NextResponse.json({ error: "db_error", message: error.message }, { status: 500 });
  }
  return NextResponse.json({ events: data ?? [] });
}
