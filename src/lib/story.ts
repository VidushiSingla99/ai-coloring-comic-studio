import { generateText, Output } from "ai";
import { openai } from "@ai-sdk/openai";
import { z } from "zod";

const schema = z.object({
  crisis: z.boolean(),
  title: z.string(),
  panels: z.array(z.object({ scene: z.string(), dialogue: z.string() })),
});

async function isSelfHarm(text: string) {
  const res = await fetch("https://api.openai.com/v1/moderations", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify({ model: "omni-moderation-latest", input: text }),
  });
  if (!res.ok) throw new Error("Safety check failed");
  const { results } = await res.json();
  const c = results[0].categories;
  return c["self-harm"] || c["self-harm/intent"] || c["self-harm/instructions"];
}

export async function makeStory(line: string) {
  if (await isSelfHarm(line)) return { crisis: true as const };

  const { output } = await generateText({
    model: openai(process.env.AI_MODEL_ID!),
    instructions:
      "Write a gentle, cozy four-panel comic with original characters. " +
      "Give exactly four panels. No advice, diagnosis or counselling. " +
      "If the input suggests self-harm, suicide or immediate danger, set crisis to true and leave panels empty.",
    prompt: line,
    output: Output.object({ schema }),
  });

  return output.crisis ? { crisis: true as const } : output;
}
