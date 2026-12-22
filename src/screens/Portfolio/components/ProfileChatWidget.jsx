import { useEffect, useId, useRef, useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import {
  ArrowUpRight,
  MessageSquare,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import {
  QUICK_PROMPTS,
  answerProfileQuestion,
  getWelcomeMessage,
} from "../profileAssistant.js";
import "./profileChatWidget.css";

function ProfileChatWidget({ profile, projects }) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState(() => [getWelcomeMessage(profile)]);
  const panelId = useId();
  const titleId = useId();
  const launcherRef = useRef(null);
  const inputRef = useRef(null);
  const endRef = useRef(null);
  const nextIdRef = useRef(1);

  useEffect(() => {
    if (!isOpen) return undefined;
    inputRef.current?.focus();

    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        launcherRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPaddingRight;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [isOpen, messages]);

  const sendMessage = (rawText) => {
    const text = rawText.trim();
    if (!text) return;

    const userMessage = {
      id: `user-${nextIdRef.current++}`,
      role: "user",
      text,
      links: [],
    };
    const reply = answerProfileQuestion(text, profile, projects);
    const assistantMessage = {
      id: `assistant-${nextIdRef.current++}`,
      role: "assistant",
      text: reply.text,
      links: reply.links,
    };

    setMessages((prev) => [...prev, userMessage, assistantMessage]);
    setInput("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sendMessage(input);
  };

  const handleReset = () => {
    setMessages([getWelcomeMessage(profile)]);
    setInput("");
    inputRef.current?.focus();
  };

  const handleClose = () => {
    setIsOpen(false);
    launcherRef.current?.focus();
  };

  const handleHashClick = (href) => {
    const target = document.getElementById(href.slice(1));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  return (
    <div className="profile-chat">
      <section
        id={panelId}
        className={
          isOpen ? "profile-chat-panel is-open" : "profile-chat-panel"
        }
        role="dialog"
        aria-modal="false"
        aria-hidden={!isOpen}
        aria-labelledby={titleId}
      >
          <header className="profile-chat-header">
            <div className="profile-chat-identity">
              <span className="profile-chat-avatar" aria-hidden="true">
                <Sparkles size={14} strokeWidth={1.9} />
              </span>
              <div>
                <h2 id={titleId}>Profile Assistant</h2>
              </div>
            </div>
            <div className="profile-chat-header-actions">
              <button
                type="button"
                className="profile-chat-icon-btn"
                onClick={handleReset}
                aria-label="Reset conversation"
                title="Reset conversation"
              >
                <RotateCcw size={14} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="profile-chat-icon-btn"
                onClick={handleClose}
                aria-label="Close profile assistant"
                title="Close"
              >
                <X size={15} aria-hidden="true" />
              </button>
            </div>
          </header>

          <div
            className="profile-chat-messages"
            role="log"
            aria-live="polite"
            aria-relevant="additions"
          >
            {messages.map((message) => (
              <div
                key={message.id}
                className={`profile-chat-bubble is-${message.role}`}
              >
                <p>{message.text}</p>
                {message.links?.length > 0 && (
                  <div className="profile-chat-links">
                    {message.links.map((link) => {
                      if (link.external) {
                        return (
                          <a
                            key={`${message.id}-${link.label}`}
                            href={link.href}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {link.label}
                            <ArrowUpRight size={12} aria-hidden="true" />
                          </a>
                        );
                      }
                      if (link.route) {
                        return (
                          <RouterLink
                            key={`${message.id}-${link.label}`}
                            to={link.href}
                          >
                            {link.label}
                            <ArrowUpRight size={12} aria-hidden="true" />
                          </RouterLink>
                        );
                      }
                      return (
                        <button
                          key={`${message.id}-${link.label}`}
                          type="button"
                          onClick={() => handleHashClick(link.href)}
                        >
                          {link.label}
                          <ArrowUpRight size={12} aria-hidden="true" />
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
            <div ref={endRef} />
          </div>

          <div className="profile-chat-prompts" aria-label="Quick questions">
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                className="profile-chat-chip"
                onClick={() => sendMessage(prompt)}
              >
                {prompt}
              </button>
            ))}
          </div>

          <form className="profile-chat-form" onSubmit={handleSubmit}>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask about skills, projects, contact..."
              aria-label="Ask a question about Praveen's profile"
              maxLength={240}
            />
            <button
              type="submit"
              className="profile-chat-send"
              disabled={!input.trim()}
              aria-label="Send message"
            >
              <Send size={14} aria-hidden="true" />
            </button>
          </form>
        </section>

      <button
        ref={launcherRef}
        type="button"
        className={
          isOpen ? "profile-chat-launcher is-open" : "profile-chat-launcher"
        }
        aria-expanded={isOpen}
        aria-controls={panelId}
        aria-label={isOpen ? "Close profile assistant" : "Open profile assistant"}
        title={isOpen ? "Close profile assistant" : "Ask about me"}
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? (
          <X key="close" size={18} aria-hidden="true" />
        ) : (
          <>
            <MessageSquare key="open" size={17} aria-hidden="true" />
            <span>Ask about me</span>
          </>
        )}
      </button>
    </div>
  );
}

export default ProfileChatWidget;
