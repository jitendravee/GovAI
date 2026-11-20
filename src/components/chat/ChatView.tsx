'use client';

import { useRef, useState, useEffect, useCallback } from 'react';
import { useUser } from '@clerk/nextjs';
import { useChatStore } from '@/store/chat';
import { useUIStore } from '@/store/ui';
import { AI_MODELS } from '@/lib/gov-data';
import { AIModelId, ChatMessage } from '@/types';
import { MessageBubble } from './MessageBubble';
import { WelcomeScreen } from './WelcomeScreen';
import { FiSend, FiPlus, FiCpu, FiSliders } from 'react-icons/fi';

function TypingIndicator() {
  return (
    <div className="flex items-start gap-3 px-2 py-3 mb-4">
      <div className="w-8 h-8 rounded-xl bg-brand-600/20 border border-brand-500/30 flex items-center justify-center flex-shrink-0">
        <span className="text-xs">🏛️</span>
      </div>
      <div className="flex items-center gap-2 bg-slate-900/90 border border-slate-800 rounded-2xl rounded-tl-sm px-4 py-3">
        <div className="typing-dot" />
        <div className="typing-dot" />
        <div className="typing-dot" />
        <span className="text-xs text-slate-400 ml-1">GovAI is analyzing eligibility & documents...</span>
      </div>
    </div>
  );
}

export function ChatView() {
  const { user } = useUser();
  const {
    selectedChat,
    selectedChatId,
    pendingPrompt,
    setPendingPrompt,
    addMessage,
    editChatRole,
    addChat,
  } = useChatStore();
  const {
    userProfile,
    selectedModel,
    setSelectedModel,
    customApiKey,
    setProfileModalOpen,
  } = useUIStore();

  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamingContent, setStreamingContent] = useState('');
  const [streamingModel, setStreamingModel] = useState<string>('');

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const isAutoScrollRef = useRef<boolean>(true);

  // Refs for smooth 60fps typewriter stream draining
  const targetTextRef = useRef<string>('');
  const displayedLenRef = useRef<number>(0);
  const networkDoneRef = useRef<boolean>(false);
  const rafIdRef = useRef<number | null>(null);

  const pinScrollToBottom = useCallback((force = false) => {
    const el = scrollContainerRef.current;
    if (!el) return;
    if (force || isAutoScrollRef.current) {
      el.scrollTop = el.scrollHeight;
    }
  }, []);

  const handleScroll = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    isAutoScrollRef.current = distanceFromBottom < 120;
  }, []);

  // Scroll to bottom when switching chats or when a new message is added
  useEffect(() => {
    pinScrollToBottom(false);
  }, [selectedChatId, selectedChat?.content.length, pinScrollToBottom]);

  // Clean up any running animation frame on unmount
  useEffect(() => {
    return () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, []);

  const handleSend = useCallback(
    async (prompt: string) => {
      if (!prompt.trim() || isStreaming) return;

      let chatId = selectedChatId;
      if (!chatId) {
        chatId = addChat(undefined);
      }

      const userMessage: ChatMessage = {
        emitter: 'user',
        message: prompt.trim(),
        timestamp: Date.now(),
      };

      isAutoScrollRef.current = true;
      addMessage(chatId, userMessage);
      setInput('');
      setIsStreaming(true);
      setStreamingContent('');
      setStreamingModel('');

      targetTextRef.current = '';
      displayedLenRef.current = 0;
      networkDoneRef.current = false;

      // Auto-name chat after first message if not already named
      const currentChat = useChatStore.getState().selectedChat;
      if (currentChat && (currentChat.role === 'New Chat' || !currentChat.role)) {
        editChatRole(chatId, prompt.trim().slice(0, 44));
      }

      // Scroll down immediately for user's own message
      requestAnimationFrame(() => pinScrollToBottom(true));

      let resolvedModel = selectedModel as string;

      // Start smooth 60fps typewriter drainer
      await new Promise<void>((resolveStream) => {
        const tick = () => {
          const target = targetTextRef.current;
          const currentLen = displayedLenRef.current;
          const remaining = target.length - currentLen;

          if (remaining > 0) {
            // Adaptive step: smooth character/word progression without lagging behind bursts
            const step = Math.max(2, Math.min(remaining, Math.ceil(remaining * 0.14) + 2));
            let nextLen = currentLen + step;

            // Snap to word boundary when possible so partial markdown tokens don't flicker
            while (nextLen < target.length && target[nextLen] !== ' ' && target[nextLen] !== '\n' && nextLen - currentLen < step + 6) {
              nextLen++;
            }

            displayedLenRef.current = nextLen;
            setStreamingContent(target.slice(0, nextLen));
            pinScrollToBottom(false);
          }

          if (networkDoneRef.current && displayedLenRef.current >= targetTextRef.current.length) {
            rafIdRef.current = null;
            resolveStream();
            return;
          }

          rafIdRef.current = requestAnimationFrame(tick);
        };

        rafIdRef.current = requestAnimationFrame(tick);

        // Run network fetch concurrently while tick drains incoming tokens
        (async () => {
          try {
            const messages = [
              ...(currentChat?.content || []).map((m) => ({
                role: m.emitter === 'user' ? 'user' : 'assistant',
                content: m.message,
              })),
              { role: 'user', content: prompt.trim() },
            ];

            const response = await fetch('/api/chat', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                messages,
                userProfile,
                schemeContext: currentChat?.schemeContext,
                model: selectedModel,
                customApiKey,
              }),
            });

            if (!response.ok) {
              throw new Error('Failed to get response');
            }

            resolvedModel = response.headers.get('X-GovAI-Model') || selectedModel;
            setStreamingModel(resolvedModel);

            const reader = response.body?.getReader();
            const decoder = new TextDecoder();
            let sseBuffer = '';

            if (reader) {
              while (true) {
                const { done, value } = await reader.read();
                if (done) break;

                sseBuffer += decoder.decode(value, { stream: true });
                const lines = sseBuffer.split('\n');
                sseBuffer = lines.pop() || '';

                for (const rawLine of lines) {
                  const line = rawLine.trim();
                  if (!line.startsWith('data: ')) continue;
                  const data = line.slice(6).trim();
                  if (data === '[DONE]') continue;
                  try {
                    const parsed = JSON.parse(data);
                    const content = parsed.choices?.[0]?.delta?.content || '';
                    if (content) {
                      targetTextRef.current += content;
                    }
                    if (parsed.model && (!resolvedModel || resolvedModel === 'auto')) {
                      resolvedModel = parsed.model;
                      setStreamingModel(parsed.model);
                    }
                  } catch {
                    // ignore partial JSON
                  }
                }
              }
            }
          } catch {
            if (!targetTextRef.current) {
              targetTextRef.current =
                'Something went wrong while connecting. Please try again.';
            }
          } finally {
            networkDoneRef.current = true;
          }
        })();
      });

      const finalContent =
        targetTextRef.current.trim() || 'Sorry, I could not generate a response.';

      // Commit final message and clear streaming state together in the same tick to prevent double-render or flicker
      addMessage(chatId, {
        emitter: 'gpt',
        message: finalContent,
        timestamp: Date.now(),
        model: resolvedModel,
      });
      setIsStreaming(false);
      setStreamingContent('');
      requestAnimationFrame(() => pinScrollToBottom(false));
    },
    [
      selectedChatId,
      isStreaming,
      addMessage,
      editChatRole,
      addChat,
      userProfile,
      selectedModel,
      customApiKey,
      pinScrollToBottom,
    ]
  );

  // Auto-run pendingPrompt when navigated from Test Cases, Schemes, or Document Guides
  useEffect(() => {
    if (pendingPrompt && !isStreaming) {
      const promptToRun = pendingPrompt;
      setPendingPrompt(null);
      handleSend(promptToRun);
    }
  }, [pendingPrompt, isStreaming, setPendingPrompt, handleSend]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend(input);
    }
  };

  const hasMessages = selectedChat && selectedChat.content.length > 0;

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-6 py-3 border-b border-slate-800 bg-slate-900/60">
        <div className="flex-1 min-w-0 pl-10 lg:pl-0">
          <h2 className="text-sm font-semibold text-white truncate">
            {selectedChat?.role || 'GovAI Citizen Consultation'}
          </h2>
          {selectedChat?.schemeContext ? (
            <p className="text-xs text-brand-400 truncate">
              🏛️ Focused Mode: {selectedChat.schemeContext.schemeName}
            </p>
          ) : (
            <p className="text-[11px] text-slate-400 truncate capitalize">
              Oriented for: {userProfile.occupation || 'Citizen'} • {userProfile.state || 'India'} •{' '}
              {userProfile.category?.toUpperCase() || 'General'}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2">
          {/* Model Selector Dropdown */}
          <div className="relative flex items-center bg-slate-800/90 border border-slate-700 rounded-xl px-2.5 py-1.5">
            <FiCpu size={13} className="text-gov-saffron mr-1.5 flex-shrink-0" />
            <select
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value as AIModelId)}
              aria-label="Select AI Model"
              className="bg-transparent text-xs font-medium text-slate-200 focus:outline-none cursor-pointer pr-1"
            >
              {AI_MODELS.map((m) => (
                <option key={m.id} value={m.id} className="bg-slate-900 text-white">
                  {m.name} ({m.badge})
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={() => setProfileModalOpen(true)}
            className="hidden sm:flex items-center gap-1.5 text-xs text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3 py-1.5 rounded-xl transition-all"
            title="Edit Citizen Profile & Document Wallet"
          >
            <FiSliders size={12} className="text-brand-400" /> Profile
          </button>

          <button
            onClick={() => addChat()}
            className="flex items-center gap-1.5 text-xs text-white bg-brand-600 hover:bg-brand-700 px-3 py-1.5 rounded-xl transition-all font-medium"
          >
            <FiPlus size={13} /> New
          </button>
        </div>
      </div>

      {/* Messages Container */}
      <div
        ref={scrollContainerRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto [overflow-anchor:none]"
      >
        {!hasMessages && !isStreaming ? (
          <WelcomeScreen
            onSelect={(text, autoSend) => {
              if (autoSend) {
                handleSend(text);
              } else {
                setInput(text);
                textareaRef.current?.focus();
              }
            }}
          />
        ) : (
          <div className="max-w-4xl mx-auto py-5 px-2 sm:px-4">
            {(selectedChat?.content || []).map((msg, i) => {
              const isLastAI =
                !isStreaming &&
                msg.emitter === 'gpt' &&
                i === (selectedChat?.content.length || 0) - 1;
              return (
                <div key={i}>
                  <MessageBubble
                    message={msg}
                    userName={user?.firstName}
                    isLatestAI={isLastAI}
                    onQuickReply={(replyText) => handleSend(replyText)}
                  />
                </div>
              );
            })}

            {/* Live Streaming Bubble */}
            {isStreaming && !streamingContent && <TypingIndicator />}
            {isStreaming && streamingContent && (
              <MessageBubble
                message={{
                  emitter: 'gpt',
                  message: streamingContent,
                  model: streamingModel || selectedModel,
                }}
                isStreaming
              />
            )}
          </div>
        )}
      </div>

      {/* Input area */}
      <div className="border-t border-slate-800 bg-slate-900/80 backdrop-blur-sm p-3 sm:p-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-end gap-2 bg-slate-800/90 rounded-2xl border border-slate-700 focus-within:border-brand-500/70 transition-all duration-200 px-4 py-3 shadow-inner">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about any Indian scheme, eligibility check, or how to get missing certificates (Income, OBC/Caste, Aadhaar)..."
              rows={1}
              className="flex-1 bg-transparent text-white placeholder-slate-400 text-sm resize-none outline-none leading-relaxed max-h-32 overflow-y-auto"
              style={{ height: 'auto' }}
              onInput={(e) => {
                const t = e.target as HTMLTextAreaElement;
                t.style.height = 'auto';
                t.style.height = Math.min(t.scrollHeight, 128) + 'px';
              }}
            />
            <button
              onClick={() => handleSend(input)}
              disabled={!input.trim() || isStreaming}
              className="flex-shrink-0 w-9 h-9 bg-brand-600 hover:bg-brand-700 disabled:opacity-40 disabled:cursor-not-allowed rounded-xl flex items-center justify-center transition-all duration-200 shadow-md shadow-brand-600/30"
            >
              {isStreaming ? (
                <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
              ) : (
                <FiSend size={15} className="text-white" />
              )}
            </button>
          </div>
          <p className="text-center text-[11px] text-slate-500 mt-2">
            GovAI cross-checks your Citizen Profile & Document Wallet against official <code className="text-slate-400">.gov.in</code> guidelines.
          </p>
        </div>
      </div>
    </div>
  );
}
