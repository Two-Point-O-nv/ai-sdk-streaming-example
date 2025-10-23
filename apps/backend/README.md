# Backend - AI Streaming API Server

An Express server demonstrating how to stream AI responses using AI SDK 5's `UIMessage` format.

## Features

- Express API endpoint for streaming chat completions
- `streamText()` integration with OpenAI GPT-5
- `UIMessage` format support with `convertToModelMessages()`
- Response streaming via `pipeUIMessageStreamToResponse()`
- CORS enabled for frontend communication

## Key Implementation

### Streaming Endpoint

```typescript
app.post("/api/chat/stream", async (req, res) => {
    const {messages} = req.body as { messages: UIMessage[] }

    const result = streamText({
        model: openai("gpt-5"),
        messages: convertToModelMessages(messages),
    });

    result.pipeUIMessageStreamToResponse(res);
});
```

### How It Works

1. **Receives** `UIMessage[]` from the frontend
2. **Converts** to model messages using `convertToModelMessages()`
3. **Streams** AI responses using `streamText()`
4. **Pipes** the response to Express using `pipeUIMessageStreamToResponse()`

### Alternative for Non-Express Environments

For platforms like Cloudflare Workers that don't provide an Express response object:

```typescript
return result.toUIMessageStreamResponse()
```

## Configuration

Create a `.env` file with your OpenAI API key:

```bash
cp .env.example .env
```

Add your key:

```
OPENAI_API_KEY=sk-...
```

## Development

```bash
pnpm dev
```

Starts the server on http://localhost:3001 with hot reload.

## Production

```bash
pnpm start
```

Runs the server without watch mode.

## Build

```bash
pnpm build
```

Compiles TypeScript to JavaScript.

## Type Check

```bash
pnpm typecheck
```

Validates TypeScript types without emitting files.

## Dependencies

- **Express 5**: Web server framework
- **ai**: Vercel AI SDK core
- **@ai-sdk/openai**: OpenAI provider
- **cors**: CORS middleware
- **tsx**: TypeScript execution engine

## API Endpoints

### `POST /api/chat/stream`

Streams chat completions in `UIMessage` format.

**Request Body:**

```json
{
  "messages": [
    {
      "id": "1",
      "role": "user",
      "parts": [
        {
          "type": "text",
          "text": "Hello!"
        }
      ]
    }
  ]
}
```
