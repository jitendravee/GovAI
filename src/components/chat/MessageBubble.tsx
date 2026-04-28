'use client';

import { ChatMessage } from '@/types';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { FiAlertTriangle } from 'react-icons/fi';
import { formatTime } from '@/lib/utils';

interface MessageBubbleProps {
  message: ChatMessage;
  userName?: string | null;
  isStreaming?: boolean;
}

export function MessageBubble({ message, userName, isStreaming }: MessageBubbleProps) {
  const isUser = message.emitter === 'user';
  const isError = message.emitter === 'error';

  if (isUser) {
    return (
      <div className="flex justify-end mb-5 px-2">
        <div style={{ maxWidth: '72%' }}>
          <div className="px-4 py-3 rounded-2xl rounded-tr-md text-sm leading-relaxed"
            style={{ background: 'linear-gradient(135deg, var(--saffron), #E55B00)', color: 'white' }}>
            {message.message}
          </div>
          {message.timestamp && (
            <p className="text-xs mt-1.5 text-right" style={{ color: 'var(--text-muted)' }}>
              {formatTime(message.timestamp)}
            </p>
          )}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex items-start gap-3 mb-5 px-2">
        <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.2)' }}>
          <FiAlertTriangle size={14} style={{ color: '#f87171' }} />
        </div>
        <div className="rounded-2xl rounded-tl-md px-4 py-3" style={{ maxWidth: '80%', background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.15)' }}>
          <p className="text-sm" style={{ color: '#fca5a5' }}>{message.message}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-3 mb-5 px-2">
      <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 text-sm"
        style={{ background: 'var(--saffron-dim)', border: '1px solid rgba(255,107,0,0.2)', flexShrink: 0 }}>
        🏛️
      </div>
      <div style={{ maxWidth: '82%', flex: 1 }}>
        <div className="px-4 py-3.5 rounded-2xl rounded-tl-md"
          style={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }}>
          <div className="prose-chat">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {message.message}
            </ReactMarkdown>
            {isStreaming && (
              <span className="inline-block w-0.5 h-4 ml-0.5 rounded-full align-middle"
                style={{ background: 'var(--saffron)', animation: 'cursor-blink 0.8s ease-in-out infinite' }} />
            )}
          </div>
        </div>
        {message.timestamp && !isStreaming && (
          <p className="text-xs mt-1.5 ml-1" style={{ color: 'var(--text-muted)' }}>
            {formatTime(message.timestamp)}
          </p>
        )}
      </div>
    </div>
  );
}
