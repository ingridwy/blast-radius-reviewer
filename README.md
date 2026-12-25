# blast-radius-reviewer

## What it does
Identify problems in pull request and rate by severity.

## How to run
Requirements: Node 20, ollama.
1. Install LLM version: `ollama pull qwen3:4b-instruct`
2. Install npm packages: `npm install`
3. Run ` npx tsx main.ts <PR link>` in command line

## How it works
- User put in the url of PR into command line.
- The app will take the text of the pull request and system prompt and pass both into a request to local LLM in a predefined zod validation schema.
- The LLM model used is ollama `qwen3:4b-instruct`.
- The response will return in the same schema and log onto console.

## Design decisions
- Use local LLM for security reason. All api call are contained in local env and be protected.
- Use temperature: 0 to decrease random result for easy comparison in eval stage.
- Use Zod to validate as it can validate response in runtime.
- Line is null in CommentSchema if function/problem is not about a specific line, e.g. the whole file.
- The promise return from LLM in callLlm function is **unknown** instead of **Review** as the return value is not validated. It is validated by ReviewSchema.safeParse in main.ts.
- Added isRealProblem in CommentSchema as prompt alone is not enough to guide LLM to skip comment if not a problem.

## Known limitations
- LLM made up file name when the git diff was not provided as file is not nullable.
  - It fulfilled the required field requirement of file in schema but the context is wrong.
- LLM rate the same problem 3 times in all different severity when the prompt did not specify only rate same problem once.
  - Changed the prompt and specified only rate same problem once. Effectiveness is not yet measured.
- Comments said not a real problem but the LLM response still listed it out. It should skip and return an empty array. 
- If more than one lines of code involved in the same function/problem, in current schema, line will be null or randomly pick one of the line.

## Roadmap
- Use startLine and endLine to represent code across different line.
- Blast radius and evals.