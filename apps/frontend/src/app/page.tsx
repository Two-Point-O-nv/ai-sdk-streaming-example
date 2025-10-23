"use client";
import {useChat} from "@ai-sdk/react";
import {DefaultChatTransport} from "ai";
import {FormEvent, useEffect, useRef, useState} from "react";


export default function Home() {
    const {
        messages,
        sendMessage,
        status,
        error,
        stop,
    } = useChat({
        transport: new DefaultChatTransport({
            api: "http://localhost:3001/api/chat/stream",
        }),
    });

    const [input, setInput] = useState("");
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({behavior: "smooth"});
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (!input.trim() || status === "streaming") return;

        // noinspection JSIgnoredPromiseFromCall
        sendMessage({text: input.trim()});
        setInput("");
    };

    const isLoading = status === "streaming" || status === "submitted";

    return (
        <div className={`flex flex-col h-full bg-white`}>
            <div className="flex-1 overflow-y-auto p-4">
                {messages.length === 0 ? (
                    <div className="flex items-center justify-center h-full text-gray-400">
                        Start a conversation
                    </div>
                ) : (
                    <div className="space-y-4">
                        {messages.map((message) => (
                            <div
                                key={message.id}
                                className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                            >
                                <div
                                    className={`max-w-[80%] rounded-lg px-4 py-2 ${
                                        message.role === "user"
                                            ? "bg-blue-500 text-white"
                                            : "bg-gray-100 text-gray-900"
                                    }`}
                                >
                                    {message.parts.map((part, index) =>
                                        part.type === "text" ? (
                                            <div key={index} className="whitespace-pre-wrap break-words">
                                                {part.text}
                                            </div>
                                        ) : null
                                    )}
                                </div>
                            </div>
                        ))}

                        {error && (
                            <div className="flex justify-center">
                                <div className="bg-red-50 text-red-600 rounded-lg px-4 py-2 text-sm">
                                    Error: {error.message}
                                </div>
                            </div>
                        )}

                        <div ref={messagesEndRef}/>
                    </div>
                )}

            </div>

            <div className="border-t border-gray-200 p-4">
                <form onSubmit={handleSubmit} className="flex gap-2">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Type a message..."
                        disabled={isLoading}
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
                    />
                    {isLoading ? (
                        <button
                            type="button"
                            onClick={stop}
                            className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                        >
                            Stop
                        </button>
                    ) : (
                        <button
                            type="submit"
                            disabled={!input.trim()}
                            className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-400 disabled:text-gray-200 disabled:cursor-not-allowed transition-colors"
                        >
                            Send
                        </button>
                    )}
                </form>
            </div>
        </div>
    );
}
