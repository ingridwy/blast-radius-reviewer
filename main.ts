import { fetchDiff } from "./diff.ts";
import { callLlm } from "./llm.ts";
import { ReviewSchema } from "./review.ts";

const SYSTEM_PROMPT = `You are a senior engineer reviewing a pull request.
Only comment on real problems in the changed lines.
Report each problem once.
A problem is code that is likely to cause a bug, security issue or lack of error handling.
Before adding a comment, question whether code change is necessary by reviewer.
If no code change is required, do not add comment.
If there are no problems, return an empty list of comments.
Use the file paths exactly as they appear in the diff.`;

const diff = await fetchDiff(process.argv[2]);
const raw = await callLlm(SYSTEM_PROMPT, diff);

const review = ReviewSchema.safeParse(raw);
if (!review.success) {
  console.error(review.error.issues);
  process.exit(1);
}
const comments = review?.data?.comments.filter((c) => c.isRealProblem);
console.log({ ...review.data, comments });