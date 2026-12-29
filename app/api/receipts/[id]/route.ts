// app/api/receipts/[id]/route.ts — Receipt fetch + independent verification (auth + ownership scoped)

import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { getSessionProfile, isMerchant } from "@/lib/auth";
import { verifyReceipt, signReceipt, getPolicySigningSecret } from "@/lib/policy/receipt";

export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const profile = await getSessionProfile();
  if (!profile) {
    return NextResponse.json({ error: "unauthorized", message: "sign in first" }, { status: 401 });
  }

  const { id } = await params;
  const supabase = createAdminClient();

  const { data: row, error } = await supabase.from("receipts").select("*").eq("id", id).maybeSingle();
  if (error) {
    return NextResponse.json({ error: "db_error", message: error.message }, { status: 500 });
  }
  if (!row) {
    return NextResponse.json({ error: "not_found", message: "receipt not found" }, { status: 404 });
  }

  // Verify ownership: caller must own the linked order or mandate, or be an authorized merchant.
  let authorized = isMerchant(profile);
  if (!authorized && row.order_id) {
    const { data: order } = await supabase
      .from("orders")
      .select("buyer_id")
      .eq("id", row.order_id)
      .maybeSingle();
    if (order?.buyer_id === profile.userId) authorized = true;
  }
  if (!authorized && row.mandate_id) {
    const { data: mandate } = await supabase
      .from("mandates")
      .select("buyer_id")
      .eq("id", row.mandate_id)
      .maybeSingle();
    if (mandate?.buyer_id === profile.userId) authorized = true;
  }
  if (!authorized) {
    return NextResponse.json({ error: "forbidden", message: "not authorized to view this receipt" }, { status: 403 });
  }

  const body = row.canonical_body;
  const secret = getPolicySigningSecret();

  const hashValid = verifyReceipt(body);
  const signatureValid = signReceipt(body, secret) === row.signature;
  const hashMatchesStored = body?.hashes?.receiptHash === row.hash;

  return NextResponse.json({
    receipt: {
      id: row.id,
      mandateId: row.mandate_id,
      orderId: row.order_id,
      hash: row.hash,
      prevHash: row.prev_hash,
      signature: row.signature,
      createdAt: row.created_at,
      body,
    },
    verification: {
      hashValid,
      signatureValid,
      hashMatchesStored,
      verified: hashValid && signatureValid && hashMatchesStored,
    },
  });
}
