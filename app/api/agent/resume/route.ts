// app/api/agent/resume/route.ts - Resume a HITL-interrupted buyer graph run (auth + owner gated)

import { NextRequest, NextResponse } from "next/server";
import { Command } from "@langchain/langgraph";
import { createBuyerGraph } from "@/lib/agent/buyer-graph";
import { getMemoryCheckpointer } from "@/lib/agent/checkpointer";
import { getSessionProfile } from "@/lib/auth";

export const instant = false;

export async function POST(request: NextRequest) {
  const profile = await getSessionProfile();
  if (!profile) {
    return NextResponse.json({ error: "unauthorized", message: "sign in first" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const threadId = typeof body?.threadId === "string" ? body.threadId.trim() : "";
  const decision = body?.decision;
  if (!threadId || !decision) {
    return NextResponse.json({ error: "invalid_request", message: "threadId and decision required" }, { status: 400 });
  }

  const expectedPrefix = `user:${profile.userId}:`;
  if (!threadId.startsWith(expectedPrefix)) {
    return NextResponse.json({ error: "forbidden", message: "not your thread" }, { status: 403 });
  }

  try {
    const checkpointer = await getMemoryCheckpointer();
    const graph = createBuyerGraph(checkpointer);
    const result = await graph.invoke(new Command({ resume: decision }), {
      configurable: { thread_id: threadId },
    });
    return NextResponse.json({ status: "resumed", result });
  } catch (e) {
    return NextResponse.json({ error: "resume_failed", message: e instanceof Error ? e.message : "unknown" }, { status: 500 });
  }
}
