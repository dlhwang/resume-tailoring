import OpenAI from "openai";
import type { z } from "zod";
import type { LlmClient, LlmJsonRequest } from "../application/ports.js";

export class OpenAiLlmClient implements LlmClient {
  private readonly client: OpenAI;
  private readonly model: string;

  constructor(options: { apiKey?: string; model?: string } = {}) {
    const apiKey = options.apiKey ?? process.env.OPENAI_API_KEY;
    if (!apiKey) {
      throw new Error("OPENAI_API_KEY is required for LLM commands.");
    }

    this.client = new OpenAI({ apiKey });
    this.model = options.model ?? process.env.OPENAI_MODEL ?? "gpt-4o-mini";
  }

  async completeJson<TSchema extends z.ZodTypeAny>(
    request: LlmJsonRequest,
    schema: TSchema
  ): Promise<z.output<TSchema>> {
    const completion = await this.client.chat.completions.create({
      model: this.model,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: request.system },
        { role: "user", content: request.user }
      ]
    });

    const content = completion.choices[0]?.message.content;
    if (!content) {
      throw new Error("OpenAI returned an empty response.");
    }

    return schema.parse(JSON.parse(content));
  }
}
