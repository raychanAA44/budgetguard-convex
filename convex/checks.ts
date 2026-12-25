import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

const ALLOWLIST = ["search", "fetch", "summarize", "demo"];

function evaluate(amount: number, cap: number | null, tool: string, spentSoFar: number) {
  if (!Number.isFinite(amount) || amount < 0) return { verdict: "BLOCK", reason: "invalid_amount" };
  if (tool && !ALLOWLIST.includes(tool)) return { verdict: "BLOCK", reason: "tool_not_allowlisted" };
  if (cap === null) return { verdict: "BLOCK", reason: "no_cap_set_never_unlimited" };
  if (!Number.isFinite(cap) || cap < 0) return { verdict: "BLOCK", reason: "invalid_cap" };
  if (spentSoFar + amount > cap) return { verdict: "BLOCK", reason: "cumulative_budget_exceeded" };
  return { verdict: "PASS", reason: "within_cumulative_cap" };
}

export const record = mutation({
  args: { amount: v.number(), cap: v.union(v.number(), v.null()), tool: v.string() },
  handler: async (ctx, args) => {
    const prior = await ctx.db.query("checks").collect();
    const spentSoFar = prior.filter((c) => c.verdict === "PASS").reduce((s, c) => s + c.amount, 0);
    const r = evaluate(args.amount, args.cap, args.tool, spentSoFar);
    const id = await ctx.db.insert("checks", { ...args, ...r, createdAt: Date.now() });
    return { id, ...r, spentSoFar, remaining: args.cap === null ? null : Math.max(0, args.cap - spentSoFar - (r.verdict === "PASS" ? args.amount : 0)) };
  },
});

export const recent = query({
  args: {},
  handler: async (ctx) => ctx.db.query("checks").withIndex("by_createdAt").order("desc").take(20),
});

export const totals = query({
  args: {},
  handler: async (ctx) => {
    const all = await ctx.db.query("checks").collect();
    return { spent: all.filter((c) => c.verdict === "PASS").reduce((s, c) => s + c.amount, 0), blocked: all.filter((c) => c.verdict === "BLOCK").length, checks: all.length };
  },
});
