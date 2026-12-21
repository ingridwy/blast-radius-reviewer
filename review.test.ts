import { ReviewSchema } from "./review.ts";

const good = {
  summary: "Adds a retry to the payment client",
  comments: [
    { file: "src/pay.ts", line: 12, severity: "high", comment: "Retry can charge twice. Add an idempotency key." },
  ],
};

const bad = {
  summary: "Adds a retry",
  comments: [
    { file: "src/pay.ts", line: -1, severity: "urgent", comment: "" },
  ],
};

console.log(ReviewSchema.safeParse(good).success);

const result = ReviewSchema.safeParse(bad);
if (!result.success) console.log(result.error.issues);