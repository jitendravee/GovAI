'use client';

import { useRef, useState, useEffect, useCallback } from 'react';
import { useUser } from '@clerk/nextjs';
import { useChatStore } from '@/store/chat';
import { useUIStore } from '@/store/ui';
import { ChatMessage, UserProfile } from '@/types';
import { MessageBubble } from './MessageBubble';
import { WelcomeScreen } from './WelcomeScreen';
import { FiSend, FiPlus } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

function TypingIndicator() {
  return (
    <div className="flex items-start gap-3 px-4 py-3">
      <div className="w-8 h-8 rounded-full bg-brand-600/20 border border-brand-500/30 flex items-center justify-center flex-shrink-0">
        <span className="text-xs">🤖</span>
      </div>
      <div className="flex items-center gap-1.5 bg-slate-800/80 rounded-2xl rounded-tl-sm px-4 py-3">
        <div className="typing-dot" />
        <div className="typing-dot" />
        <div className="typing-dot" />
      </div>
    </div>
  );
}

export function ChatView() {
  const { user } = useUser();
  const { selectedChat, selectedChatId, addMessage, editChatRole, addChat } = useChatStore();
  const { setSidebarOpen } = useUIStore();
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamingContent, setStreamingContent] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [selectedChat?.content, streamingContent]);

  const getUserProfile = (): UserProfile | undefined => {
    try {
      const stored = localStorage.getItem('govai-profile');
      return stored ? JSON.parse(stored) : undefined;
    } catch {
      return undefined;
    }
  };

  const handleSend = useCallback(async (prompt: string) => {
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

    addMessage(chatId, userMessage);
    setInput('');
    setIsStreaming(true);
    setStreamingContent('');

    // Auto-name chat after first message
    const currentChat = useChatStore.getState().selectedChat;
    if (currentChat && (currentChat.role === 'New Chat' || !currentChat.role)) {
      editChatRole(chatId, prompt.trim().slice(0, 40));
    }

    try {
      const userProfile = getUserProfile();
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
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to get response');
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let fullContent = '';

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value);
          const lines = chunk.split('\n');

          for (const line of lines) {
            if (line.startsWith('data: ')) {
              const data = line.slice(6);
              if (data === '[DONE]') continue;
              try {
                const parsed = JSON.parse(data);
                const content = parsed.choices?.[0]?.delta?.content || '';
                fullContent += content;
                setStreamingContent(fullContent);
              } catch {
                // ignore parse errors for incomplete chunks
              }
            }
          }
        }
      }

      addMessage(chatId, {
        emitter: 'gpt',
        message: fullContent || 'Sorry, I could not generate a response.',
        timestamp: Date.now(),
      });
    } catch (err) {
      addMessage(chatId, {
        emitter: 'error',
        message: 'Something went wrong. Please check your connection and try again.',
        timestamp: Date.now(),
      });
    } finally {
      setIsStreaming(false);
      setStreamingContent('');
    }
  }, [selectedChatId, isStreaming, addMessage, editChatRole, addChat]);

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
      <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-800 bg-slate-900/50">
        <div className="flex-1 min-w-0">
          <h2 className="text-sm font-medium text-white truncate">
            {selectedChat?.role || 'New Chat'}
          </h2>
          {selectedChat?.schemeContext && (
            <p className="text-xs text-brand-400">
              🏛️ {selectedChat.schemeContext.schemeName}
            </p>
          )}
        </div>
        <button
          onClick={() => addChat()}
          className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 px-3 py-1.5 rounded-lg transition-all"
        >
          <FiPlus size={12} /> New
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto">
        {!hasMessages ? (
          <WelcomeScreen onSelect={(text) => { setInput(text); textareaRef.current?.focus(); }} />
        ) : (
          <div className="max-w-3xl mx-auto py-4 px-2">
            <AnimatePresence>
              {selectedChat.content.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <MessageBubble message={msg} userName={user?.firstName} />
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Streaming indicator */}
            {isStreaming && !streamingContent && <TypingIndicator />}
            {isStreaming && streamingContent && (
              <MessageBubble
                message={{ emitter: 'gpt', message: streamingContent }}
                isStreaming
              />
            )}
            <div ref={bottomRef} />
          </div>
        )}
      </div>

      {/* Input area */}
      <div className="border-t border-slate-800 bg-slate-900/80 backdrop-blur-sm p-4">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-end gap-2 bg-slate-800 rounded-2xl border border-slate-700 focus-within:border-brand-500/60 transition-all duration-200 px-4 py-3">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about government schemes, eligibility, or how to apply..."
              rows={1}
              className="flex-1 bg-transparent text-white placeholder-slate-500 text-sm resize-none outline-none leading-relaxed max-h-32 overflow-y-auto"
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
              className="flex-shrink-0 w-8 h-8 bg-brand-600 hover:bg-brand-700 disabled:opacity-40 disabled:cursor-not-allowed rounded-xl flex items-center justify-center transition-all duration-200"
            >
              {isStreaming ? (
                <span className="w-3.5 h-3.5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
              ) : (
                <FiSend size={14} className="text-white" />
              )}
            </button>
          </div>
          <p className="text-center text-xs text-slate-600 mt-2">
            GovAI provides guidance only. Always verify on official government websites.
          </p>
        </div>
      </div>
    </div>
  );
}
