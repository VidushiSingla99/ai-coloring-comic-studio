import { generateText } from "ai";
import { openai } from "@ai-sdk/openai";

const { text, usage } = await generateText({
  model: openai(process.env.AI_MODEL_ID!),
  prompt: "Write a four-panel cozy comic script about a rainy evening at a tea stall.",
});

console.log(text, usage);
