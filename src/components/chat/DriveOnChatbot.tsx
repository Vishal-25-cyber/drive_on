"use client";

import {
  Fragment,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUp,
  ArrowUpRight,
  RotateCcw,
  X,
} from "lucide-react";
import {
  CHATBOT_NAME,
  CHATBOT_SUGGESTED_QUESTIONS,
  CHATBOT_WELCOME_MESSAGE,
} from "@/lib/chatbot-knowledge";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { CHAT_MAX_MESSAGE_LENGTH } from "@/lib/validation";
import type { ChatApiResponse, ChatHistoryTurn, ChatMessage } from "@/types";

const CLASSIC_CAR_IMAGE_SRC = "/images/driveon-chatbot-classic-car.jpg";
const emptySubscribe = () => () => {};

function createWelcomeMessage(): ChatMessage {
  return {
    id: "welcome",
    role: "assistant",
    content: CHATBOT_WELCOME_MESSAGE,
    createdAt: "",
  };
}

function formatMessageTime(isoDate: string): string {
  if (!isoDate) return "";
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
  });
}

const INLINE_TOKEN_REGEX =
  /(\*\*[^*]+\*\*|\+91[\s-]?86672[\s-]?99454|86672[\s-]?99454|\/(?:about|services|why-choose-us|careers#apply-form|careers|contact#enquiry-form|contact))/g;

function renderInlineFormattedText(
  text: string,
  onNavigate?: () => void
): ReactNode[] {
  const parts = text.split(INLINE_TOKEN_REGEX);
  return parts.map((part, index) => {
    if (!part) return null;

    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={index} className="font-semibold text-ivory">
          {part.slice(2, -2)}
        </strong>
      );
    }

    if (/^(?:\+91[\s-]?)?86672[\s-]?99454$/.test(part)) {
      return (
        <a
          key={index}
          href={siteConfig.contact.phoneHref}
          className="font-semibold text-gold underline decoration-gold/55 underline-offset-2 transition-colors hover:text-ivory"
        >
          {part}
        </a>
      );
    }

    if (part.startsWith("/")) {
      const cleanLabel =
        part === "/contact#enquiry-form" || part === "/contact"
          ? "Reach Us form"
          : part === "/careers#apply-form" || part === "/careers"
          ? "Careers page"
          : part === "/why-choose-us"
          ? "Why Choose Us"
          : part === "/services"
          ? "Services"
          : "About Us";

      return (
        <Link
          key={index}
          href={part}
          onClick={onNavigate}
          className="inline-flex items-center gap-0.5 font-medium text-gold underline decoration-gold/55 underline-offset-2 transition-colors hover:text-ivory"
        >
          <span>{cleanLabel}</span>
          <ArrowUpRight className="h-3 w-3 opacity-75" />
        </Link>
      );
    }

    return <Fragment key={index}>{part}</Fragment>;
  });
}

function renderAssistantContent(
  content: string,
  onNavigate?: () => void
): ReactNode {
  const paragraphs = content.split(/\n{2,}/);
  return paragraphs.map((block, blockIdx) => {
    const lines = block.split("\n");
    return (
      <div key={blockIdx} className={blockIdx > 0 ? "mt-2" : undefined}>
        {lines.map((line, lineIdx) => {
          const trimmed = line.trim();
          const isBullet = /^[-•*]\s+/.test(trimmed);
          if (isBullet) {
            const bulletText = trimmed.replace(/^[-•*]\s+/, "");
            return (
              <div key={lineIdx} className="mt-1 flex items-start gap-2">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold/85"
                />
                <span>{renderInlineFormattedText(bulletText, onNavigate)}</span>
              </div>
            );
          }

          return (
            <p
              key={lineIdx}
              className={cn(
                lineIdx > 0 ? "mt-1" : undefined,
                blockIdx === 1 &&
                  trimmed === siteConfig.brand.tagline &&
                  "font-display text-[15px] italic font-semibold tracking-wide text-gold"
              )}
            >
              {renderInlineFormattedText(line, onNavigate)}
            </p>
          );
        })}
      </div>
    );
  });
}

export function DriveOnChatbot() {
  const pathname = usePathname() || "/";
  const hydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    createWelcomeMessage(),
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorBanner, setErrorBanner] = useState<{
    message: string;
    lastFailedPrompt?: string;
  } | null>(null);
  const [showAllTopics, setShowAllTopics] = useState(false);

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  // Clear any legacy stored chat history so every page visit/user starts completely fresh
  useEffect(() => {
    try {
      window.sessionStorage.removeItem("drive-on-assistant-history-v1");
    } catch {
      // Ignore storage access errors
    }
  }, []);

  // Smoothly scroll to latest message whenever messages or loading indicator update
  useEffect(() => {
    if (!isOpen || !scrollContainerRef.current) return;
    const el = scrollContainerRef.current;
    el.scrollTo({
      top: el.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isLoading, isOpen, errorBanner]);

  // Focus text input when opening and close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 180);

    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  const hasUserMessages = useMemo(
    () => messages.some((m) => m.role === "user"),
    [messages]
  );

  const sendMessageToAssistant = useCallback(
    async (rawText: string, options?: { isRetry?: boolean }) => {
      const trimmed = rawText.trim().slice(0, CHAT_MAX_MESSAGE_LENGTH);
      if (!trimmed || isLoading) return;

      setErrorBanner(null);

      let nextMessages = messages;
      if (!options?.isRetry) {
        const userMessage: ChatMessage = {
          id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          role: "user",
          content: trimmed,
          createdAt: new Date().toISOString(),
        };
        nextMessages = [...messages, userMessage];
        setMessages(nextMessages);
        setInputValue("");
        setShowAllTopics(false);
      }

      setIsLoading(true);

      const historyForApi: ChatHistoryTurn[] = nextMessages
        .slice(0, -1)
        .filter((m) => m.id !== "welcome")
        .slice(-12)
        .map((m) => ({
          role: m.role,
          content: m.content,
        }));

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: trimmed,
            history: historyForApi,
            currentPage: pathname,
          }),
        });

        let data: ChatApiResponse | null = null;
        try {
          data = (await response.json()) as ChatApiResponse;
        } catch {
          data = null;
        }

        if (!response.ok || !data?.ok || !data.reply) {
          setErrorBanner({
            message:
              data?.error ||
              `Unable to reach the HAPYRYD Assistant right now. Please call ${siteConfig.contact.phoneDisplay} directly.`,
            lastFailedPrompt: trimmed,
          });
          return;
        }

        const assistantMessage: ChatMessage = {
          id: `assistant-${Date.now()}-${Math.random()
            .toString(36)
            .slice(2, 7)}`,
          role: "assistant",
          content: data.reply,
          createdAt: new Date().toISOString(),
        };

        setMessages((prev) => [...prev, assistantMessage]);
      } catch {
        setErrorBanner({
          message: `Connection interrupted. Please check your network or call ${siteConfig.contact.phoneDisplay} directly.`,
          lastFailedPrompt: trimmed,
        });
      } finally {
        setIsLoading(false);
      }
    },
    [isLoading, messages, pathname]
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessageToAssistant(inputValue);
  };

  const handleTextareaKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void sendMessageToAssistant(inputValue);
    }
  };

  const handleClearConversation = useCallback(() => {
    setMessages([createWelcomeMessage()]);
    setInputValue("");
    setErrorBanner(null);
    setShowAllTopics(false);
  }, []);

  const handleCloseFresh = useCallback(() => {
    setIsOpen(false);
    handleClearConversation();
  }, [handleClearConversation]);

  const handleNavigateClose = useCallback(() => {
    setIsOpen(false);
  }, []);

  const showSuggestionsPanel = !hasUserMessages || showAllTopics;

  return (
    <>
      <AnimatePresence>
        {isOpen ? (
          <Fragment key="drive-on-concierge-overlay">
            {/* Click or touch anywhere outside the chat panel to close immediately */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-40 bg-black/45 backdrop-blur-[2px]"
            />

            <motion.section
              role="dialog"
              aria-modal="true"
              aria-label={CHATBOT_NAME}
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.97 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                "fixed z-50 flex flex-col overflow-hidden rounded-2xl border border-gold/30 bg-[#101013] text-ivory shadow-[0_32px_90px_rgba(0,0,0,0.78)]",
                "right-3 bottom-3 left-3 h-[min(80dvh,600px)] max-h-[calc(100dvh-5.25rem)]",
                "sm:left-auto sm:right-6 sm:bottom-6 sm:h-[min(82dvh,625px)] sm:w-[404px]"
              )}
            >
              {/* Minimalist Full-Bleed Classic Car Header */}
              <header className="relative overflow-hidden border-b border-white/[0.08] px-5 pt-4 pb-3.5">
                <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                  <Image
                    src={CLASSIC_CAR_IMAGE_SRC}
                    alt=""
                    fill
                    sizes="410px"
                    className="object-cover object-[78%_55%] opacity-75"
                    priority
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(95deg, #101013 34%, rgba(82,21,38,0.72) 70%, rgba(16,16,19,0.28) 100%)",
                    }}
                  />
                </div>

                <div className="relative z-10 flex items-center justify-between gap-3">
                  <div>
                    <h2 className="font-display text-2xl font-semibold leading-none tracking-tight text-ivory">
                      <span className="text-ivory">HAPY</span>
                      <span className="text-gold">RYD</span>{" "}
                      <span className="font-sans text-xs font-normal tracking-normal text-ivory/75">
                        Assistant
                      </span>
                    </h2>
                    <p className="mt-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-gold/90">
                      {siteConfig.brand.tagline}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {hasUserMessages ? (
                      <button
                        type="button"
                        onClick={handleClearConversation}
                        title="Clear conversation"
                        aria-label="Clear conversation"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/45 text-ivory/80 backdrop-blur-xs transition-colors hover:border-gold hover:text-gold"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                      </button>
                    ) : null}
                    <button
                      type="button"
                      onClick={handleCloseFresh}
                      title="Close chat"
                      aria-label="Close chat window"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/45 text-ivory/80 backdrop-blur-xs transition-colors hover:border-gold hover:text-gold"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </header>

              {/* Open Unboxed Conversation Canvas */}
              <div
                ref={scrollContainerRef}
                className="flex-1 space-y-4 overflow-y-auto px-5 py-4"
                style={{
                  background:
                    "radial-gradient(circle at 85% 0%, rgba(82,21,38,0.14), transparent 50%), #101013",
                }}
              >
                {messages.map((message) => {
                  const isUser = message.role === "user";
                  const isWelcome = message.id === "welcome";
                  const formattedTime = hydrated
                    ? formatMessageTime(message.createdAt)
                    : "";

                  if (isWelcome) {
                    return (
                      <div
                        key={message.id}
                        className="border-l-2 border-gold/65 pl-3.5 text-[13.5px] leading-relaxed text-ivory/90"
                      >
                        {renderAssistantContent(message.content)}
                      </div>
                    );
                  }

                  if (isUser) {
                    return (
                      <div key={message.id} className="flex flex-col items-end">
                        <div className="max-w-[85%] rounded-2xl rounded-tr-xs border border-gold/30 bg-burgundy/90 px-3.5 py-2.5 text-[13px] leading-relaxed text-ivory shadow-xs">
                          <p className="whitespace-pre-wrap">{message.content}</p>
                        </div>
                        {formattedTime ? (
                          <span className="mt-1 px-1 font-mono text-[10px] text-ivory/35">
                            {formattedTime}
                          </span>
                        ) : null}
                      </div>
                    );
                  }

                  return (
                    <div key={message.id} className="flex flex-col items-start">
                      <div className="max-w-[92%] border-l border-gold/55 pl-3.5 py-0.5 text-[13px] leading-relaxed text-ivory/92">
                        {renderAssistantContent(
                          message.content,
                          handleNavigateClose
                        )}
                      </div>
                      {formattedTime ? (
                        <span className="mt-1 pl-3.5 font-mono text-[10px] text-ivory/35">
                          {formattedTime}
                        </span>
                      ) : null}
                    </div>
                  );
                })}

                {/* Frameless Minimal Quick Topics */}
                {showSuggestionsPanel ? (
                  <div className="pt-1">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-ivory/45">
                        Quick Topics
                      </span>
                      {hasUserMessages ? (
                        <button
                          type="button"
                          onClick={() => setShowAllTopics(false)}
                          className="text-[11px] font-medium text-ivory/50 hover:text-gold"
                        >
                          Hide
                        </button>
                      ) : null}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {CHATBOT_SUGGESTED_QUESTIONS.map((item) => (
                        <button
                          key={item.label}
                          type="button"
                          disabled={isLoading}
                          onClick={() => void sendMessageToAssistant(item.prompt)}
                          className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 text-[11px] font-medium text-ivory/88 transition-all hover:border-gold/60 hover:bg-burgundy/75 hover:text-ivory disabled:cursor-not-allowed disabled:opacity-45"
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : null}

                {/* Subtle Typing Indicator */}
                {isLoading ? (
                  <div className="flex items-center gap-2 border-l border-gold/40 pl-3.5 py-1">
                    <span className="flex items-center gap-1" aria-hidden="true">
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gold [animation-delay:-0.3s]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ivory/75 [animation-delay:-0.15s]" />
                      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gold" />
                    </span>
                    <span className="text-[11px] text-ivory/55">Replying...</span>
                  </div>
                ) : null}

                {/* Minimal Inline Error Banner */}
                {errorBanner ? (
                  <div
                    role="alert"
                    className="border-l-2 border-burgundy bg-burgundy/20 px-3.5 py-2.5 text-xs leading-relaxed text-ivory/90"
                  >
                    <p>{errorBanner.message}</p>
                    <div className="mt-2 flex items-center gap-3">
                      {errorBanner.lastFailedPrompt ? (
                        <button
                          type="button"
                          onClick={() =>
                            void sendMessageToAssistant(
                              errorBanner.lastFailedPrompt!,
                              { isRetry: true }
                            )
                          }
                          className="font-semibold text-gold underline underline-offset-2 hover:text-ivory"
                        >
                          Retry
                        </button>
                      ) : null}
                      <a
                        href={siteConfig.contact.phoneHref}
                        className="font-semibold text-ivory/85 underline underline-offset-2 hover:text-gold"
                      >
                        Call {siteConfig.contact.phoneDisplay}
                      </a>
                    </div>
                  </div>
                ) : null}
              </div>

              {/* Clean Pill Composer Dock */}
              <form
                onSubmit={handleSubmit}
                className="border-t border-white/[0.08] bg-[#0B0B0D] px-4 py-3"
              >
                <div className="flex items-center gap-2 rounded-full border border-gold/25 bg-[#18181D] py-1 pr-1 pl-4 transition-colors focus-within:border-gold/75">
                  <label htmlFor="driveon-chat-input" className="sr-only">
                    Ask HAPYRYD AI Assistant a question
                  </label>
                  <textarea
                    id="driveon-chat-input"
                    ref={inputRef}
                    rows={1}
                    value={inputValue}
                    maxLength={CHAT_MAX_MESSAGE_LENGTH}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleTextareaKeyDown}
                    placeholder="Ask anything about HAPYRYD..."
                    className="max-h-20 min-h-[24px] flex-1 resize-none bg-transparent py-1 text-[13px] text-ivory placeholder:text-ivory/40 focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={isLoading || !inputValue.trim()}
                    aria-label="Send message"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold text-charcoal transition-transform hover:scale-105 disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ArrowUp className="h-4 w-4 stroke-[2.25]" />
                  </button>
                </div>
              </form>
            </motion.section>
          </Fragment>
        ) : null}
      </AnimatePresence>

      {/* Small Classic Car Floating Trigger (Cleanly hidden while drawer is open) */}
      <AnimatePresence>
        {!isOpen ? (
          <motion.button
            key="drive-on-classic-car-launcher"
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label="Open HAPYRYD AI Assistant"
            aria-expanded={false}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.18 }}
            title="HAPYRYD AI Assistant"
            className="group fixed right-4 bottom-4 z-40 flex h-14 w-14 items-center justify-center rounded-full border-2 border-gold/85 bg-charcoal p-0.5 shadow-[0_14px_34px_rgba(0,0,0,0.62)] hover:border-gold sm:right-6 sm:bottom-6 sm:h-15 sm:w-15"
          >
            <span className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-charcoal">
              <Image
                src={CLASSIC_CAR_IMAGE_SRC}
                alt="HAPYRYD AI Assistant"
                fill
                sizes="60px"
                priority
                className="scale-[1.32] object-cover object-[48%_58%] transition-transform duration-300 group-hover:scale-[1.38]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-gold/35"
              />
              <span
                aria-hidden="true"
                className="absolute right-1.5 bottom-1.5 h-2 w-2 rounded-full bg-emerald-400 ring-2 ring-charcoal"
              />
            </span>
          </motion.button>
        ) : null}
      </AnimatePresence>
    </>
  );
}
