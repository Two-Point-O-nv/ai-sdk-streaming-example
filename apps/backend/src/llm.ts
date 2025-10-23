import {createOpenAI} from "@ai-sdk/openai";
import type {OpenAIChatModelId} from "@ai-sdk/openai/internal";

export function openai(model: OpenAIChatModelId) {
    // Other ways of accessing the API key could be used here (e.g. in cloudflare workers)
    if (!process.env.OPENAI_API_KEY) {
        throw new Error("OPENAI_API_KEY is not set");
    }
    return createOpenAI({
        apiKey: process.env.OPENAI_API_KEY,
    })(model);
}
