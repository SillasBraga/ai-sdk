import { tools } from "@/ai/tools";
import { openai } from "@ai-sdk/openai";
import { convertToModelMessages, stepCountIs, streamText } from "ai";
import { NextRequest } from "next/server";

export async function POST(request: NextRequest) {
  const { messages } = await request.json();

  const modelMessages = await convertToModelMessages(messages);

  const result = streamText({
    model: openai.chat("gpt-4o-2024-11-20"),
    tools,
    messages: modelMessages,
    stopWhen: stepCountIs(5),
    system: `
      Sempre responda em markdown sem aspas no inicio ou fim da mensagem.
    `,
  });

  return result.toUIMessageStreamResponse();
}
