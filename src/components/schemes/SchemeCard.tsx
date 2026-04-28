'use client';

import { GovernmentScheme } from '@/types';
import { useSchemesStore } from '@/store/schemes';
import { FiBookmark, FiMessageSquare, FiExternalLink } from 'react-icons/fi';
import { cn } from '@/lib/utils';

const CATEGORY_COLORS: Record<string, string> = {
  agriculture: 'text-green-400 bg-green-400/10 border-green-400/20',
  education: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
  health: 'text-red-400 bg-red-400/10 border-red-400/20',
  women: 'text-pink-400 bg-pink-400/10 border-pink-400/20',
  housing: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20',
  employment: 'text-orange-400 bg-orange-400/10 border-orange-400/20',
  social: 'text-purple-400 bg-purple-400/10 border-purple-400/20',
  financial: 'text-cyan-400 bg-cyan-400/10 border-cyan-400/20',
};

const CATEGORY_EMOJIS: Record<string, string> = {
  agriculture: '🌾',
  education: '📚',
  health: '🏥',
  women: '👩',
  housing: '🏠',
  employment: '💼',
  social: '🤝',
  financial: '💰',
};

interface SchemeCardProps {
  scheme: GovernmentScheme;
  onChat: () => void;
}

export function SchemeCard({ scheme, onChat }: SchemeCardProps) {
  const { toggleShortlist, isShortlisted } = useSchemesStore();
  const shortlisted = isShortlisted(scheme.id);
  const colorClass = CATEGORY_COLORS[scheme.category] || 'text-slate-400 bg-slate-400/10 border-slate-400/20';
  const emoji = CATEGORY_EMOJIS[scheme.category] || '📋';

  return (
    <div className="scheme-card flex flex-col group">
      {/* Header */}
      <div className="flex items-start justify-between gap-2 mb-3">
        <div className="flex items-start gap-2 flex-1 min-w-0">
          <span className="text-xl flex-shrink-0 mt-0.5">{emoji}</span>
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-semibold text-white leading-snug line-clamp-2">
              {scheme.name}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5 truncate">{scheme.ministry}</p>
          </div>
        </div>
        <button
          onClick={() => toggleShortlist(scheme.id)}
          className={cn(
            'flex-shrink-0 p-1.5 rounded-lg transition-all duration-200',
            shortlisted
              ? 'text-brand-400 bg-brand-600/20'
              : 'text-slate-600 hover:text-brand-400 hover:bg-brand-600/10 opacity-0 group-hover:opacity-100'
          )}
        >
          <FiBookmark size={14} fill={shortlisted ? 'currentColor' : 'none'} />
        </button>
      </div>

      {/* Category badge */}
      <span className={cn('tag border mb-3 self-start', colorClass)}>
        {scheme.category}
      </span>

      {/* Description */}
      <p className="text-xs text-slate-400 leading-relaxed line-clamp-3 flex-1 mb-3">
        {scheme.description}
      </p>

      {/* Match score */}
      {scheme.matchScore && (
        <div className="mb-3">
          <div className="flex justify-between text-xs mb-1">
            <span className="text-slate-500">Match</span>
            <span className="text-brand-400 font-medium">{scheme.matchScore}%</span>
          </div>
          <div className="h-1 bg-slate-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-brand-600 rounded-full transition-all duration-700"
              style={{ width: `${scheme.matchScore}%` }}
            />
          </div>
        </div>
      )}

      {/* Benefits */}
      <div className="bg-slate-900/50 rounded-xl px-3 py-2 mb-3">
        <p className="text-xs text-slate-500 mb-0.5">Benefit</p>
        <p className="text-xs text-slate-300 line-clamp-2">{scheme.benefits}</p>
      </div>

      {/* Actions */}
      <div className="flex gap-2 mt-auto">
        <button
          onClick={onChat}
          className="flex-1 flex items-center justify-center gap-1.5 text-xs bg-brand-600 hover:bg-brand-700 text-white py-2 rounded-xl transition-all duration-200 font-medium"
        >
          <FiMessageSquare size={12} /> Chat about this
        </button>
        {scheme.applicationUrl && (
          <a
            href={scheme.applicationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-xl bg-slate-700 hover:bg-slate-600 text-slate-400 hover:text-white transition-all"
            title="Open official website"
          >
            <FiExternalLink size={14} />
          </a>
        )}
      </div>
    </div>
  );
}
