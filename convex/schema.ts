import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  checks: defineTable({
    amount: v.number(),
    cap: v.union(v.number(), v.null()),
    tool: v.string(),
    verdict: v.string(),
    reason: v.string(),
    createdAt: v.number(),
  }).index("by_createdAt", ["createdAt"]),
});
