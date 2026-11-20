'use client';

import { useSchemesStore } from '@/store/schemes';
import { useChatStore } from '@/store/chat';
import { useUIStore } from '@/store/ui';
import { CURATED_SCHEMES } from '@/lib/gov-data';
import { GovernmentScheme } from '@/types';
import { SchemeCard } from './SchemeCard';
import { motion } from 'framer-motion';
import { FiBookmark, FiGrid } from 'react-icons/fi';

export function ShortlistView() {
  const { schemes, shortlistedIds } = useSchemesStore();
  const { addChat, setPendingPrompt } = useChatStore();
  const { setActiveTab } = useUIStore();

  const sourceList = schemes.length > 0 ? schemes : CURATED_SCHEMES;
  const shortlisted = sourceList.filter((s) => shortlistedIds.includes(s.id));

  const handleChatWithScheme = (scheme: GovernmentScheme) => {
    addChat({
      schemeName: scheme.name,
      schemeId: scheme.id,
      category: scheme.category,
    });
    setPendingPrompt(
      `Check my eligibility and document readiness for ${scheme.name}, and guide me through the step-by-step online and offline application process.`
    );
    setActiveTab('chat');
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="border-b border-slate-800 bg-slate-900/60 px-6 py-4">
        <div className="flex items-center gap-3">
          <FiBookmark size={18} className="text-brand-400" />
          <div>
            <h2 className="font-display text-lg font-bold text-white">Shortlisted Schemes</h2>
            <p className="text-slate-400 text-xs">{shortlisted.length} bookmarked for application</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 lg:p-6">
        {shortlisted.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-center">
            <div className="w-16 h-16 rounded-2xl bg-slate-800/50 flex items-center justify-center mx-auto mb-4">
              <FiBookmark size={24} className="text-slate-600" />
            </div>
            <p className="text-slate-400 mb-2">No shortlisted schemes yet</p>
            <p className="text-slate-500 text-xs mb-4">
              Browse My Schemes and bookmark the schemes you want to apply for
            </p>
            <button
              onClick={() => setActiveTab('schemes')}
              className="flex items-center gap-2 btn-primary text-xs"
            >
              <FiGrid size={14} /> Browse Personalized Schemes
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 max-w-6xl mx-auto">
            {shortlisted.map((scheme, i) => (
              <motion.div
                key={scheme.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ delay: i * 0.05 }}
                className="h-full"
              >
                <SchemeCard
                  scheme={scheme}
                  onChat={() => handleChatWithScheme(scheme)}
                />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
