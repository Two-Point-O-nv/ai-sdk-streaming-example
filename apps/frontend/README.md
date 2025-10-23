# Frontend - AI SDK Chat Interface

A Next.js application demonstrating how to consume AI SDK 5's `UIMessage` streaming responses on the client side.

## Features

- Real-time streaming chat interface using `useChat()` hook
- `DefaultChatTransport` for backend communication
- Auto-scrolling message display
- Loading states and error handling
- Stop generation capability
- Responsive UI with Tailwind CSS

## Key Components

### Chat Hook Configuration

```tsx
const {messages, sendMessage, status, error, stop} = useChat({
    transport: new DefaultChatTransport({
        api: "http://localhost:3001/api/chat/stream",
    }),
});
```

The `useChat()` hook from `@ai-sdk/react` handles:

- Message state management
- Streaming response consumption
- Status tracking (idle, submitted, streaming)
- Error handling

### UIMessage Structure

Messages follow the `UIMessage` format with a `parts` array:

```tsx
message.parts.map((part, index) =>
    part.type === "text" ? (
        <div key={index}>{part.text}</div>
    ) : null
)
```

## Development

```bash
pnpm dev
```

Runs the Next.js development server on http://localhost:3000

## Build

```bash
pnpm build
```

Creates an optimized production build.

## Type Check

```bash
pnpm typecheck
```

Validates TypeScript types without emitting files.

## Configuration

The backend API endpoint is configured in `page.tsx`:

```tsx
api: "http://localhost:3001/api/chat/stream"
```
