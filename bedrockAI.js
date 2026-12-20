// BEDROCK AI: used later, when AI_MODE=bedrock.
// Install first:  npm install @aws-sdk/client-bedrock-runtime
// (Lambda Node 20 runtime does NOT include this package by default for Node 18+ bundling, so bundle it.)
import { BEDROCK_MODEL_ID, AWS_REGION } from "./config.js";

const SYSTEM_PROMPT = `You are the request-parsing engine of KINDORA, a community help platform.
Convert the user's message into JSON ONLY (no extra text) with exactly this shape:
{
  "summary": string,
  "urgency": "low" | "medium" | "high",
  "location": { "name": string },
  "items": [ { "name": string, "category": "warmth" | "food" | "essentials", "quantity": number } ],
  "missions": [ { "type": "donation" | "food_rescue" | "volunteer" | "paid_task",
                  "module": string, "title": string, "needs": string, "quantity": number, "paid"?: boolean } ]
}
Rules: split one request into several missions. Add a "volunteer" mission for distribution.
Add a "paid_task" (FestiveHands) mission for transport if the quantity is large.`;

export async function parseRequest({ text, location }) {
  // Imported lazily so mock mode never needs the AWS package.
  const { BedrockRuntimeClient, ConverseCommand } = await import("@aws-sdk/client-bedrock-runtime");
  const client = new BedrockRuntimeClient({ region: AWS_REGION });

  const res = await client.send(
    new ConverseCommand({
      modelId: BEDROCK_MODEL_ID,
      system: [{ text: SYSTEM_PROMPT }],
      messages: [{
        role: "user",
        content: [{ text: `Message: ${text}\nUser location hint: ${location?.name ?? "unknown"}` }],
      }],
      inferenceConfig: { maxTokens: 800, temperature: 0.2 },
    })
  );

  const raw = res.output.message.content[0].text;
  const json = JSON.parse(raw.replace(/```json|```/g, "").trim());
  return {
    ...json,
    location: { name: json.location?.name ?? location?.name ?? "Unknown", lat: location?.lat ?? null, lng: location?.lng ?? null },
    source: "bedrock",
  };
}
