import z from "zod";
import { ReviewSchema } from "./review.ts";
const OLLAMA_URL = "http://localhost:11434/api/chat";
const MODEL = "qwen3:4b-instruct";

export const callLlm = async (system: string, user: string): Promise<unknown> => {
  const res = await fetch(OLLAMA_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
      format: z.toJSONSchema(ReviewSchema),
      stream: false,
      options: { temperature: 0 },
    }),
  });

  if (!res.ok) throw new Error(`Ollama error: ${res.status}`);
  const data = await res.json();
  return JSON.parse(data.message.content);
};