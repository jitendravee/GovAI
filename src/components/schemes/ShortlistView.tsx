'use client';

import { useSchemesStore } from '@/store/schemes';
import { useChatStore } from '@/store/chat';
import { useUIStore } from '@/store/ui';
import { GovernmentScheme } from '@/types';
import { SchemeCard } from './SchemeCard';
import { motion } from 'framer-motion';
import { FiBookmark, FiGrid } from 'react-icons/fi';

export function ShortlistView() {
  const { schemes, shortlistedIds } = useSchemesStore();
  const { addChat } = useChatStore();
  const { setActiveTab } = useUIStore();

  const shortlisted = schemes.filter((s) => shortlistedIds.includes(s.id));

  const handleChatWithScheme = (scheme: GovernmentScheme) => {
    addChat({ schemeName: scheme.name, schemeId: scheme.id, category: scheme.category });
    setActiveTab('chat');
  };

  return (
    <div className="flex flex-col h-full" style={{ background: 'var(--navy)' }}>
      <div className="flex-shrink-0 px-6 pt-5 pb-4" style={{ borderBottom: '1px solid var(--border)', background: 'var(--surface)' }}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: 'var(--saffron-dim)', border: '1px solid rgba(255,107,0,0.2)' }}>
            <FiBookmark size={16} style={{ color: 'var(--saffron)' }} />
          </div>
          <div>
            <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: '1.5rem', fontWeight: 400, color: 'var(--text-primary)', lineHeight: 1.2 }}>
              Saved Schemes
            </h2>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
              {shortlisted.length} scheme{shortlisted.length !== 1 ? 's' : ''} bookmarked
            </p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-5">
        {shortlisted.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-center">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
              style={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }}>
              <FiBookmark size={24} style={{ color: 'var(--text-muted)' }} />
            </div>
            <p className="text-sm mb-1" style={{ color: 'var(--text-secondary)' }}>No saved schemes yet</p>
            <p className="text-xs mb-5" style={{ color: 'var(--text-muted)' }}>
              Browse schemes and tap the bookmark icon to save them here
            </p>
            <button
              onClick={() => setActiveTab('schemes')}
              className="btn-primary"
            >
              <FiGrid size={14} /> Browse Schemes
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {shortlisted.map((scheme, i) => (
              <motion.div
                key={scheme.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ delay: i * 0.04 }}
              >
                <SchemeCard scheme={scheme} onChat={() => handleChatWithScheme(scheme)} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
