'use client';

import { useState } from 'react';
import { ChatMessage } from '@/types';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { FiAlertTriangle, FiCopy, FiCheck } from 'react-icons/fi';
import { formatTime } from '@/lib/utils';

interface MessageBubbleProps {
  message: ChatMessage;
  userName?: string | null;
  isStreaming?: boolean;
  isLatestAI?: boolean;
  onQuickReply?: (text: string) => void;
}

const DEFAULT_FOLLOW_UPS = [
  '✅ I have these documents — walk me through online registration',
  '❌ I am missing the Income / Caste Certificate — how do I get it?',
  '🏢 How can I apply offline at my nearest CSC or Tehsil office?',
];

export function MessageBubble({
  message,
  isStreaming,
  isLatestAI,
  onQuickReply,
}: MessageBubbleProps) {
  const [copied, setCopied] = useState(false);
  const isUser = message.emitter === 'user';
  const isError = message.emitter === 'error';

  const handleCopy = () => {
    navigator.clipboard?.writeText(message.message);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  if (isUser) {
    return (
      <div className="flex justify-end mb-5 px-2">
        <div className="max-w-[80%]">
          <div className="bg-gradient-to-br from-brand-600 to-brand-700 text-white rounded-2xl rounded-tr-sm px-4 py-3 text-sm leading-relaxed shadow-md shadow-brand-950/50">
            {message.message}
          </div>
          {message.timestamp && (
            <p className="text-[11px] text-slate-500 mt-1 text-right">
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
        <div className="w-8 h-8 rounded-xl bg-red-500/20 border border-red-500/30 flex items-center justify-center flex-shrink-0">
          <FiAlertTriangle size={14} className="text-red-400" />
        </div>
        <div className="max-w-[85%] bg-red-500/10 border border-red-500/20 rounded-2xl rounded-tl-sm px-4 py-3">
          <p className="text-sm text-red-300">{message.message}</p>
        </div>
      </div>
    );
  }

  const followUps = message.suggestions || DEFAULT_FOLLOW_UPS;

  // GPT / GovAI message
  return (
    <div className="flex items-start gap-3 mb-6 px-2">
      <div className="w-8 h-8 rounded-xl bg-brand-600/20 border border-brand-500/30 flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm">
        <span className="text-sm">🏛️</span>
      </div>
      <div className="max-w-[88%] flex-1 min-w-0">
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl rounded-tl-sm px-5 py-4 shadow-lg">
          {/* Top bar inside AI bubble */}
          <div className="flex items-center justify-between gap-2 pb-2.5 mb-3 border-b border-slate-800/80">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-white">GovAI Official Guide</span>
              {message.model && (
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-brand-600/20 text-brand-300 border border-brand-500/30 font-mono">
                  {message.model}
                </span>
              )}
            </div>
            {!isStreaming && (
              <button
                onClick={handleCopy}
                className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-white px-2 py-0.5 rounded-md hover:bg-slate-800 transition-all"
                title="Copy response"
              >
                {copied ? (
                  <>
                    <FiCheck size={11} className="text-emerald-400" />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <FiCopy size={11} />
                    <span>Copy</span>
                  </>
                )}
              </button>
            )}
          </div>

          <div className="prose-chat text-slate-200 overflow-x-auto">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {message.message}
            </ReactMarkdown>
            {isStreaming && (
              <span className="inline-block w-1.5 h-4 bg-brand-400 ml-1 animate-pulse rounded-sm" />
            )}
          </div>
        </div>

        {/* Timestamp */}
        {message.timestamp && !isStreaming && (
          <p className="text-[11px] text-slate-500 mt-1 ml-1">
            {formatTime(message.timestamp)}
          </p>
        )}

        {/* Oriented Follow-up Action Chips */}
        {isLatestAI && !isStreaming && onQuickReply && (
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {followUps.map((chip, idx) => (
              <button
                key={idx}
                onClick={() => onQuickReply(chip)}
                className="text-xs text-slate-300 hover:text-white bg-slate-800/70 hover:bg-brand-600/20 border border-slate-700/80 hover:border-brand-500/50 rounded-xl px-3 py-1.5 transition-all text-left"
              >
                {chip}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
