'use client';

import { GovernmentScheme } from '@/types';
import { useSchemesStore } from '@/store/schemes';
import { useUIStore } from '@/store/ui';
import { FiBookmark, FiMessageSquare, FiExternalLink, FiPhone } from 'react-icons/fi';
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
  const { userProfile } = useUIStore();
  const shortlisted = isShortlisted(scheme.id);
  const colorClass = CATEGORY_COLORS[scheme.category] || 'text-slate-400 bg-slate-400/10 border-slate-400/20';
  const emoji = CATEGORY_EMOJIS[scheme.category] || '📋';

  const checkHasDoc = (docName: string): boolean => {
    const dl = docName.toLowerCase();
    if (dl.includes('aadhaar')) return Boolean(userProfile.hasAadhaar);
    if (dl.includes('pan')) return Boolean(userProfile.hasPan);
    if (dl.includes('ration') || dl.includes('bpl')) return Boolean(userProfile.hasRationCard);
    if (dl.includes('bank')) return Boolean(userProfile.hasBankAccount);
    if (dl.includes('income')) return Boolean(userProfile.hasIncomeCertificate);
    if (dl.includes('caste')) return Boolean(userProfile.hasCasteCertificate);
    if (dl.includes('domicile') || dl.includes('residence')) return Boolean(userProfile.hasDomicileCertificate);
    if (dl.includes('land') || dl.includes('7/12') || dl.includes('khasra')) return Boolean(userProfile.hasLandRecords);
    return true;
  };

  const docsList = scheme.documents || [];
  const readyDocs = docsList.filter(checkHasDoc).length;

  return (
    <div className="scheme-card flex flex-col group h-full justify-between">
      <div>
        {/* Header */}
        <div className="flex items-start justify-between gap-2 mb-2.5">
          <div className="flex items-start gap-2.5 flex-1 min-w-0">
            <span className="text-xl flex-shrink-0 mt-0.5">{emoji}</span>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-semibold text-white leading-snug line-clamp-2">
                {scheme.name}
              </h3>
              <p className="text-[11px] text-slate-400 mt-0.5 truncate">{scheme.ministry}</p>
            </div>
          </div>
          <button
            onClick={() => toggleShortlist(scheme.id)}
            aria-label="Shortlist scheme"
            className={cn(
              'flex-shrink-0 p-1.5 rounded-lg transition-all duration-200',
              shortlisted
                ? 'text-brand-400 bg-brand-600/20'
                : 'text-slate-500 hover:text-brand-400 hover:bg-brand-600/10'
            )}
          >
            <FiBookmark size={14} fill={shortlisted ? 'currentColor' : 'none'} />
          </button>
        </div>

        {/* Category + Helpline row */}
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <span className={cn('tag border capitalize', colorClass)}>
            {scheme.category}
          </span>
          {scheme.helpline && (
            <span className="text-[11px] text-slate-400 flex items-center gap-1">
              <FiPhone size={10} className="text-emerald-400" /> {scheme.helpline}
            </span>
          )}
        </div>

        {/* Match score & reason */}
        {scheme.matchScore && (
          <div className="mb-3 bg-slate-900/60 border border-slate-700/50 rounded-xl p-2.5">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-400 font-medium">Profile Eligibility Match</span>
              <span className="text-emerald-400 font-bold">{scheme.matchScore}%</span>
            </div>
            <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden mb-1.5">
              <div
                className="h-full bg-gradient-to-r from-brand-500 to-emerald-400 rounded-full transition-all duration-500"
                style={{ width: `${scheme.matchScore}%` }}
              />
            </div>
            {scheme.matchReasons && scheme.matchReasons[0] && (
              <p className="text-[11px] text-brand-300 truncate">
                ✓ {scheme.matchReasons[0]}
              </p>
            )}
          </div>
        )}

        {/* Description */}
        <p className="text-xs text-slate-300 leading-relaxed line-clamp-3 mb-3">
          {scheme.description}
        </p>

        {/* Benefits */}
        <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-3 py-2 mb-3">
          <p className="text-[10px] uppercase tracking-wider text-emerald-400 font-semibold mb-0.5">
            Key Benefit
          </p>
          <p className="text-xs text-white font-medium line-clamp-2">{scheme.benefits}</p>
        </div>

        {/* Document Readiness Pills */}
        {docsList.length > 0 && (
          <div className="mb-3">
            <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1.5">
              <span>Required Documents</span>
              <span className="text-slate-300 font-medium">
                {readyDocs}/{docsList.length} in Wallet
              </span>
            </div>
            <div className="flex flex-wrap gap-1">
              {docsList.slice(0, 4).map((doc, idx) => {
                const hasIt = checkHasDoc(doc);
                return (
                  <span
                    key={idx}
                    className={`text-[10px] px-2 py-0.5 rounded-md border truncate max-w-full ${
                      hasIt
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                        : 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                    }`}
                  >
                    {hasIt ? '✅' : '⚠️'} {doc}
                  </span>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex gap-2 pt-2 border-t border-slate-700/40 mt-auto">
        <button
          onClick={onChat}
          className="flex-1 flex items-center justify-center gap-1.5 text-xs bg-brand-600 hover:bg-brand-700 text-white py-2.5 rounded-xl transition-all duration-200 font-semibold shadow-sm"
        >
          <FiMessageSquare size={12} /> Check Eligibility & Apply
        </button>
        {scheme.applicationUrl && (
          <a
            href={scheme.applicationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl bg-slate-700/80 hover:bg-slate-600 text-slate-300 hover:text-white transition-all flex items-center justify-center"
            title="Open official .gov.in portal"
          >
            <FiExternalLink size={14} />
          </a>
        )}
      </div>
    </div>
  );
}
