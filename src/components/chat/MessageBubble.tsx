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
      <div className="flex justify-end mb-4 px-2">
        <div className="max-w-[75%]">
          <div className="bg-brand-600 text-white rounded-2xl rounded-tr-sm px-4 py-3 text-sm leading-relaxed">
            {message.message}
          </div>
          {message.timestamp && (
            <p className="text-xs text-slate-600 mt-1 text-right">
              {formatTime(message.timestamp)}
            </p>
          )}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex items-start gap-3 mb-4 px-2">
        <div className="w-8 h-8 rounded-full bg-red-500/20 border border-red-500/30 flex items-center justify-center flex-shrink-0">
          <FiAlertTriangle size={14} className="text-red-400" />
        </div>
        <div className="max-w-[80%] bg-red-500/10 border border-red-500/20 rounded-2xl rounded-tl-sm px-4 py-3">
          <p className="text-sm text-red-300">{message.message}</p>
        </div>
      </div>
    );
  }

  // GPT message
  return (
    <div className="flex items-start gap-3 mb-4 px-2">
      <div className="w-8 h-8 rounded-full bg-brand-600/20 border border-brand-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
        <span className="text-xs">🏛️</span>
      </div>
      <div className="max-w-[80%] flex-1">
        <div className="bg-slate-800/80 border border-slate-700/50 rounded-2xl rounded-tl-sm px-4 py-3">
          <div className="prose-chat text-slate-200">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {message.message}
            </ReactMarkdown>
            {isStreaming && (
              <span className="inline-block w-0.5 h-4 bg-brand-400 ml-0.5 animate-pulse" />
            )}
          </div>
        </div>
        {message.timestamp && !isStreaming && (
          <p className="text-xs text-slate-600 mt-1 ml-1">
            {formatTime(message.timestamp)}
          </p>
        )}
      </div>
    </div>
  );
}
