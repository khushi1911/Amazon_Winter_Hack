// Switch between mock AI and Amazon Bedrock with ONE setting.
// Locally:   AI_MODE=mock   (default)
// On Lambda: AI_MODE=bedrock  (set as a Lambda environment variable)
export const AI_MODE = process.env.AI_MODE || "mock";
export const BEDROCK_MODEL_ID =
  process.env.BEDROCK_MODEL_ID || "anthropic.claude-3-haiku-20240307-v1:0";
export const AWS_REGION = process.env.AWS_REGION || "us-east-1";
