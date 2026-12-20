// The ONLY file the rest of the app imports for AI.
// Teammates call parseRequest(); they never care if it is mock or Bedrock.
import { AI_MODE } from "./config.js";
import * as mock from "./mockAI.js";

export async function parseRequest(input) {
  if (AI_MODE === "bedrock") {
    try {
      const bedrock = await import("./bedrockAI.js");
      return await bedrock.parseRequest(input);
    } catch (err) {
      console.error("Bedrock failed, falling back to mock:", err.message);
    }
  }
  return mock.parseRequest(input);
}
