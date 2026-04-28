'use client';

import { GovernmentScheme } from '@/types';
import { useSchemesStore } from '@/store/schemes';
import { FiBookmark, FiMessageSquare, FiExternalLink } from 'react-icons/fi';

const CATEGORY_CONFIG: Record<string, { color: string; bg: string; border: string; emoji: string }> = {
  agriculture: { color: '#4ade80', bg: 'rgba(74,222,128,0.08)', border: 'rgba(74,222,128,0.15)', emoji: '🌾' },
  education:   { color: '#60a5fa', bg: 'rgba(96,165,250,0.08)', border: 'rgba(96,165,250,0.15)', emoji: '📚' },
  health:      { color: '#f87171', bg: 'rgba(248,113,113,0.08)', border: 'rgba(248,113,113,0.15)', emoji: '🏥' },
  women:       { color: '#f472b6', bg: 'rgba(244,114,182,0.08)', border: 'rgba(244,114,182,0.15)', emoji: '👩' },
  housing:     { color: '#facc15', bg: 'rgba(250,204,21,0.08)', border: 'rgba(250,204,21,0.15)', emoji: '🏠' },
  employment:  { color: '#fb923c', bg: 'rgba(251,146,60,0.08)', border: 'rgba(251,146,60,0.15)', emoji: '💼' },
  social:      { color: '#c084fc', bg: 'rgba(192,132,252,0.08)', border: 'rgba(192,132,252,0.15)', emoji: '🤝' },
  financial:   { color: '#22d3ee', bg: 'rgba(34,211,238,0.08)', border: 'rgba(34,211,238,0.15)', emoji: '💰' },
};

interface SchemeCardProps {
  scheme: GovernmentScheme;
  onChat: () => void;
}

export function SchemeCard({ scheme, onChat }: SchemeCardProps) {
  const { toggleShortlist, isShortlisted } = useSchemesStore();
  const shortlisted = isShortlisted(scheme.id);
  const cfg = CATEGORY_CONFIG[scheme.category] || { color: '#94a3b8', bg: 'rgba(148,163,184,0.08)', border: 'rgba(148,163,184,0.15)', emoji: '📋' };

  return (
    <div className="scheme-card group">
      {/* Top row */}
      <div className="flex items-start justify-between gap-2 mb-3">
        <div className="flex items-center gap-2.5 flex-1 min-w-0">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
            style={{ background: cfg.bg, border: `1px solid ${cfg.border}` }}>
            {cfg.emoji}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-semibold leading-snug line-clamp-2"
              style={{ color: 'var(--text-primary)' }}>
              {scheme.name}
            </h3>
            <p className="text-xs mt-0.5 truncate" style={{ color: 'var(--text-muted)' }}>
              {scheme.ministry}
            </p>
          </div>
        </div>
        <button
          onClick={() => toggleShortlist(scheme.id)}
          className="p-2 rounded-xl transition-all duration-200 flex-shrink-0"
          style={{
            background: shortlisted ? 'var(--saffron-dim)' : 'transparent',
            color: shortlisted ? 'var(--saffron)' : 'var(--text-muted)',
            border: shortlisted ? '1px solid rgba(255,107,0,0.2)' : '1px solid transparent',
          }}
        >
          <FiBookmark size={13} fill={shortlisted ? 'currentColor' : 'none'} />
        </button>
      </div>

      {/* Category tag */}
      <span className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg font-medium mb-3"
        style={{ background: cfg.bg, color: cfg.color, border: `1px solid ${cfg.border}` }}>
        {scheme.category}
      </span>

      {/* Description */}
      <p className="text-xs leading-relaxed line-clamp-3 mb-3 flex-1" style={{ color: 'var(--text-secondary)' }}>
        {scheme.description}
      </p>

      {/* Match score */}
      {scheme.matchScore && (
        <div className="mb-3">
          <div className="flex justify-between text-xs mb-1.5">
            <span style={{ color: 'var(--text-muted)' }}>Match score</span>
            <span className="font-semibold" style={{ color: scheme.matchScore > 70 ? 'var(--green)' : 'var(--saffron)' }}>
              {scheme.matchScore}%
            </span>
          </div>
          <div className="h-1 rounded-full overflow-hidden" style={{ background: 'var(--surface-4)' }}>
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{
                width: `${scheme.matchScore}%`,
                background: scheme.matchScore > 70
                  ? 'linear-gradient(to right, var(--green), #38bdf8)'
                  : 'linear-gradient(to right, var(--saffron), #FF4500)',
              }}
            />
          </div>
        </div>
      )}

      {/* Benefit highlight */}
      <div className="rounded-xl px-3 py-2.5 mb-4" style={{ background: 'var(--surface-3)' }}>
        <p className="text-xs font-medium mb-1" style={{ color: 'var(--text-muted)' }}>Benefit</p>
        <p className="text-xs line-clamp-2" style={{ color: 'var(--text-secondary)' }}>{scheme.benefits}</p>
      </div>

      {/* Actions */}
      <div className="flex gap-2 mt-auto">
        <button
          onClick={onChat}
          className="flex-1 flex items-center justify-center gap-1.5 text-xs py-2.5 rounded-xl font-medium transition-all duration-200"
          style={{ background: 'var(--saffron-dim)', color: 'var(--saffron-light)', border: '1px solid rgba(255,107,0,0.2)' }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLElement).style.background = 'var(--saffron)';
            (e.currentTarget as HTMLElement).style.color = 'white';
            (e.currentTarget as HTMLElement).style.borderColor = 'var(--saffron)';
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLElement).style.background = 'var(--saffron-dim)';
            (e.currentTarget as HTMLElement).style.color = 'var(--saffron-light)';
            (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,107,0,0.2)';
          }}
        >
          <FiMessageSquare size={12} /> Ask AI about this
        </button>
        {scheme.applicationUrl && (
          <a
            href={scheme.applicationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl transition-all duration-200 flex items-center justify-center"
            style={{ background: 'var(--surface-3)', color: 'var(--text-muted)', border: '1px solid var(--border)' }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.color = 'var(--text-primary)';
              (e.currentTarget as HTMLElement).style.background = 'var(--surface-4)';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)';
              (e.currentTarget as HTMLElement).style.background = 'var(--surface-3)';
            }}
            title="Apply on official website"
          >
            <FiExternalLink size={13} />
          </a>
        )}
      </div>
    </div>
  );
}
