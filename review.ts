import { z } from "zod";

export const SeveritySchema = z.enum([
  "high",
  "medium",
  "low"
]);

export const CommentSchema = z.object({
  file: z.string().describe("Path of the changed file, as shown in the diff"),
  line: z.number().int().positive().nullable()
    .describe("Line number in the new version of the file. Null if the comment is not about a specific line"),
  severity: SeveritySchema.describe(
    "high: must fix before merge, e.g. bug, security issue, data loss. " +
    "medium: should fix but does not block merge, e.g. slow code, missing error handling or tests. " +
    "low: optional, e.g. naming, formatting"
  ),
  comment: z.string().min(1).describe("What the problem is, why it matters, and how to fix it."),
  isRealProblem: z.boolean().describe("Indicates whether the comment is a real problem that requires fixing."+
    "False if the comment only describes or approves a change"),
});

export const ReviewSchema = z.object({
  summary: z.string().min(1).describe("summarize what function is changed in the diff. which module or files have changes") ,
  comments: z.array(CommentSchema).describe("Problems found in the diff. Empty array if there are none; do not invent problems."),
});

export type Review = z.infer<typeof ReviewSchema>;
