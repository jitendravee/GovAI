'use client';

import { useRef, useState, useEffect, useCallback } from 'react';
import { useUser } from '@clerk/nextjs';
import { useChatStore } from '@/store/chat';
import { useUIStore } from '@/store/ui';
import { ChatMessage, UserProfile } from '@/types';
import { MessageBubble } from './MessageBubble';
import { WelcomeScreen } from './WelcomeScreen';
import { FiSend, FiPlus, FiMenu } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

function TypingIndicator() {
  return (
    <div className="flex items-start gap-3 mb-5 px-2">
      <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 text-sm"
        style={{ background: 'var(--saffron-dim)', border: '1px solid rgba(255,107,0,0.2)' }}>
        🏛️
      </div>
      <div className="px-4 py-3 rounded-2xl rounded-tl-md" style={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }}>
        <div className="flex items-center gap-1.5">
          <div className="typing-dot" />
          <div className="typing-dot" />
          <div className="typing-dot" />
        </div>
      </div>
    </div>
  );
}

export function ChatView() {
  const { user } = useUser();
  const { selectedChat, selectedChatId, addMessage, editChatRole, addChat } = useChatStore();
  const { toggleSidebar } = useUIStore();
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
    if (!chatId) chatId = addChat(undefined);

    const userMessage: ChatMessage = {
      emitter: 'user',
      message: prompt.trim(),
      timestamp: Date.now(),
    };

    addMessage(chatId, userMessage);
    setInput('');
    setIsStreaming(true);
    setStreamingContent('');

    const currentChat = useChatStore.getState().selectedChat;
    if (currentChat && (currentChat.role === 'New Chat' || !currentChat.role)) {
      editChatRole(chatId, prompt.trim().slice(0, 42));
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
        body: JSON.stringify({ messages, userProfile, schemeContext: currentChat?.schemeContext }),
      });

      if (!response.ok) throw new Error('Failed to get response');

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
              } catch {}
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
    <div className="flex flex-col h-full" style={{ background: 'var(--navy)' }}>
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 flex-shrink-0"
        style={{ borderBottom: '1px solid var(--border)', background: 'var(--surface)' }}>
        <button onClick={toggleSidebar} className="p-2 rounded-xl lg:hidden btn-ghost">
          <FiMenu size={16} />
        </button>
        <div className="flex-1 min-w-0">
          {selectedChat?.schemeContext ? (
            <div>
              <p className="text-xs font-medium" style={{ color: 'var(--saffron)' }}>
                Discussing scheme
              </p>
              <h2 className="text-sm font-semibold truncate" style={{ color: 'var(--text-primary)' }}>
                {selectedChat.schemeContext.schemeName}
              </h2>
            </div>
          ) : (
            <h2 className="text-sm font-medium truncate" style={{ color: 'var(--text-secondary)' }}>
              {selectedChat?.role || 'New conversation'}
            </h2>
          )}
        </div>
        <button
          onClick={() => addChat()}
          className="btn-ghost text-xs"
          style={{ border: '1px solid var(--border)' }}
        >
          <FiPlus size={13} /> New
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto">
        {!hasMessages ? (
          <WelcomeScreen onSelect={(text) => { setInput(text); textareaRef.current?.focus(); }} />
        ) : (
          <div className="max-w-3xl mx-auto py-6 px-2">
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

            {isStreaming && !streamingContent && <TypingIndicator />}
            {isStreaming && streamingContent && (
              <MessageBubble message={{ emitter: 'gpt', message: streamingContent }} isStreaming />
            )}
            <div ref={bottomRef} />
          </div>
        )}
      </div>

      {/* Input */}
      <div className="flex-shrink-0 px-4 py-4" style={{ borderTop: '1px solid var(--border)', background: 'var(--surface)' }}>
        <div className="max-w-3xl mx-auto">
          <div className="flex items-end gap-3 rounded-2xl px-4 py-3 transition-all duration-200"
            style={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }}
            onFocus={e => (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,107,0,0.35)'}
            onBlur={e => (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'}
          >
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about schemes, eligibility, how to apply..."
              rows={1}
              className="flex-1 bg-transparent text-sm resize-none outline-none leading-relaxed"
              style={{ color: 'var(--text-primary)', maxHeight: '140px', overflowY: 'auto' }}
              onInput={(e) => {
                const t = e.target as HTMLTextAreaElement;
                t.style.height = 'auto';
                t.style.height = Math.min(t.scrollHeight, 140) + 'px';
              }}
            />
            <button
              onClick={() => handleSend(input)}
              disabled={!input.trim() || isStreaming}
              className="flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200"
              style={{
                background: (!input.trim() || isStreaming) ? 'var(--surface-4)' : 'var(--saffron)',
                color: 'white',
              }}
            >
              {isStreaming ? (
                <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <FiSend size={15} />
              )}
            </button>
          </div>
          <p className="text-center text-xs mt-2.5" style={{ color: 'var(--text-muted)' }}>
            Press Enter to send · Shift+Enter for new line · GovAI provides guidance only
          </p>
        </div>
      </div>
    </div>
  );
}
