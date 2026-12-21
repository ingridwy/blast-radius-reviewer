import { fetchDiff } from "./diff.ts";
import { callLlm } from "./llm.ts";
import { ReviewSchema } from "./review.ts";

const SYSTEM_PROMPT = `You are a senior engineer reviewing a pull request.
Only comment on real problems in the changed lines.
Report each problem once. Use the file paths exactly as they appear in the diff.`;

const diff = await fetchDiff(process.argv[2]);
const raw = await callLlm(SYSTEM_PROMPT, diff);

const review = ReviewSchema.safeParse(raw);
if (!review.success) {
  console.error(review.error.issues);
  process.exit(1);
}
console.log(review.data);
