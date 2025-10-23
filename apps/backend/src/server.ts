import express from 'express'
import {openai} from "./llm.js";
import {convertToModelMessages, streamText, type UIMessage} from "ai";
import cors from "cors";

const app = express()
const port = 3001


app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.post("/api/chat/stream", async (req, res) => {
    const body = req.body;
    if (typeof body !== "object" || body === undefined || body === null || !("messages" in body) || !Array.isArray(body.messages)) {
        return new Response("Bad Request", {status: 400});
    }
    const {messages} = body as { messages: UIMessage[] }


    const result = streamText({
        model: openai("gpt-5"),
        messages: convertToModelMessages(messages),
        providerOptions: {
            openai: {
                reasoningEffort: 'low',
            }
        }
    });

    // Streaming the response in express, or other frameworks that use Node.js's http module and provide the response object:
    result.pipeUIMessageStreamToResponse(res);

    // Streaming the response in environments that don't provide the response object directly, e.g., Cloudflare Workers:
    // return result.toUIMessageStreamResponse()
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
