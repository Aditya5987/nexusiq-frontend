
import { useState, useRef, useEffect } from "react";
import {
  Bot,
  Send,
  User,
  Sparkles,
  Trash2,
  ShieldCheck,
  LoaderCircle,
  Wrench,
} from "lucide-react";

type Message = {
  id: number;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
};

const suggestions = [
  "Show me all users in Microsoft Entra ID",
  "Find identities with privileged access",
  "Identify users without MFA",
  "Summarize identity security risks",
];

export default function AIAssistantPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [prompt, setPrompt] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = (text = prompt) => {
    const content = text.trim();

    if (!content || isLoading) return;

    const userMessage: Message = {
      id: Date.now(),
      role: "user",
      content,
      timestamp: new Date().toLocaleTimeString(),
    };

    setMessages((current) => [...current, userMessage]);
    setPrompt("");
    setIsLoading(true);

    // Temporary UI placeholder. Actual Strands API call will be added later.
    window.setTimeout(() => {
      const assistantMessage: Message = {
        id: Date.now() + 1,
        role: "assistant",
        content:
          "The NexusIQ AI Agent API is not connected yet. Once the Python Strands Agent backend is integrated, I will be able to analyze identities, invoke MCP tools and report security findings.",
        timestamp: new Date().toLocaleTimeString(),
      };

      setMessages((current) => [...current, assistantMessage]);
      setIsLoading(false);
    }, 700);
  };

  const clearConversation = () => {
    if (isLoading) return;
    setMessages([]);
  };

  return (
    <div className="ai-assistant-page">
      <div className="page-heading">
        <div>
          <div className="eyebrow">AGENTIC IDENTITY SECURITY</div>
          <h1>AI Assistant</h1>
          <p>Analyze identity risks and interact with your security environment.</p>
        </div>

        <button
          type="button"
          className="secondary-button"
          onClick={clearConversation}
          disabled={isLoading || messages.length === 0}
        >
          <Trash2 size={15} />
          Clear Chat
        </button>
      </div>

      <section className="ai-chat-container">
        <div className="ai-chat-header">
          <div className="ai-agent-avatar">
            <Bot size={22} />
          </div>

          <div className="ai-agent-info">
            <strong>NexusIQ Security Agent</strong>
            <span>
              <span className="ai-online-dot" />
              Agent interface ready
            </span>
          </div>

          <div className="ai-model-label">
            <Sparkles size={14} />
            Strands Agent
          </div>
        </div>

        <div className="ai-chat-messages">
          {messages.length === 0 ? (
            <div className="ai-welcome">
              <div className="ai-welcome-icon">
                <ShieldCheck size={30} />
              </div>

              <h2>How can I help secure your identities?</h2>

              <p>
                Ask questions about identity security, access permissions,
                cloud accounts and security risks.
              </p>

              <div className="ai-suggestions">
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => sendMessage(suggestion)}
                  >
                    <Sparkles size={14} />
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((message) => (
              <div
                className={`ai-message ${message.role}`}
                key={message.id}
              >
                <div className="ai-message-avatar">
                  {message.role === "assistant" ? (
                    <Bot size={17} />
                  ) : (
                    <User size={17} />
                  )}
                </div>

                <div className="ai-message-content">
                  <div className="ai-message-meta">
                    <strong>
                      {message.role === "assistant" ? "NexusIQ Agent" : "You"}
                    </strong>
                    <span>{message.timestamp}</span>
                  </div>

                  <p>{message.content}</p>
                </div>
              </div>
            ))
          )}

          {isLoading && (
            <div className="ai-message assistant">
              <div className="ai-message-avatar">
                <Bot size={17} />
              </div>
              <div className="ai-loading">
                <LoaderCircle size={17} />
                Preparing response...
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        <div className="ai-chat-input-area">
          <form
            className="ai-chat-form"
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage();
            }}
          >
            <textarea
              value={prompt}
              onChange={(event) => setPrompt(event.target.value)}
              placeholder="Ask NexusIQ about identity security..."
              rows={2}
              disabled={isLoading}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  sendMessage();
                }
              }}
            />

            <button
              type="submit"
              className="ai-send-button"
              disabled={!prompt.trim() || isLoading}
              aria-label="Send message"
            >
              <Send size={18} />
            </button>
          </form>

          <div className="ai-input-footer">
            <span>
              <Wrench size={13} />
              MCP tool execution will be available after backend integration.
            </span>
            <span>Enter to send · Shift + Enter for new line</span>
          </div>
        </div>
      </section>

      <div className="ai-disclaimer">
        Demo interface: AI responses are placeholders, not actual Strands Agent output.
      </div>
    </div>
  );
}
