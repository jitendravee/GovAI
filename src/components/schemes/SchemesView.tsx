'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSchemesStore } from '@/store/schemes';
import { useChatStore } from '@/store/chat';
import { useUIStore } from '@/store/ui';
import { GovernmentScheme } from '@/types';
import { SchemeCard } from './SchemeCard';
import { FiRefreshCw, FiSearch, FiSliders } from 'react-icons/fi';

const CATEGORY_LABELS: Record<string, { label: string; emoji: string }> = {
  all: { label: 'All Schemes', emoji: '🗂️' },
  agriculture: { label: 'Agriculture', emoji: '🌾' },
  education: { label: 'Education', emoji: '📚' },
  health: { label: 'Health', emoji: '🏥' },
  women: { label: 'Women', emoji: '👩' },
  housing: { label: 'Housing', emoji: '🏠' },
  employment: { label: 'Employment', emoji: '💼' },
  social: { label: 'Social Security', emoji: '🤝' },
  financial: { label: 'Financial Loans', emoji: '💰' },
};

export function SchemesView() {
  const { schemes, isLoading, setSchemes, setLoading } = useSchemesStore();
  const { addChat, setPendingPrompt } = useChatStore();
  const { setActiveTab, userProfile, setProfileModalOpen } = useUIStore();
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [error, setError] = useState<string | null>(null);

  const fetchSchemes = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/schemes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userProfile }),
      });

      if (!res.ok) throw new Error('Failed to fetch schemes');

      const data = await res.json();
      if (data.schemes && Array.isArray(data.schemes)) {
        setSchemes(data.schemes);
      }
    } catch {
      setError('Could not load schemes. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [userProfile, setLoading, setSchemes]);

  useEffect(() => {
    fetchSchemes();
  }, [fetchSchemes]);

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

  const filtered = schemes.filter((s) => {
    const matchesCategory = activeCategory === 'all' || s.category === activeCategory;
    const matchesSearch =
      !searchQuery ||
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="border-b border-slate-800 bg-slate-900/60 px-6 py-4">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="font-display text-lg font-bold text-white">
              Personalized Government Schemes ({filtered.length})
            </h2>
            <p className="text-slate-400 text-xs mt-0.5 capitalize">
              Ranked for: {userProfile.occupation || 'Citizen'} • {userProfile.state || 'India'} •{' '}
              {userProfile.category?.toUpperCase() || 'General'} • Income: {userProfile.income || 'All'}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setProfileModalOpen(true)}
              className="flex items-center gap-1.5 text-xs text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3 py-2 rounded-xl transition-all"
            >
              <FiSliders size={13} className="text-brand-400" /> Adjust Profile Filter
            </button>
            <button
              onClick={() => fetchSchemes()}
              disabled={isLoading}
              className="flex items-center gap-1.5 text-xs text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3 py-2 rounded-xl transition-all disabled:opacity-50"
            >
              <FiRefreshCw size={13} className={isLoading ? 'animate-spin' : ''} />
              Refresh
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="relative mb-3">
          <FiSearch size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search schemes by name, benefit, ministry, or keyword (e.g. kisan, scholarship, loan, solar)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-800/90 border border-slate-700 text-white placeholder-slate-400 text-xs sm:text-sm rounded-xl pl-9 pr-4 py-2.5 focus:outline-none focus:border-brand-500/60 transition-all"
          />
        </div>

        {/* Category filter */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {Object.entries(CATEGORY_LABELS).map(([key, { label, emoji }]) => (
            <button
              key={key}
              onClick={() => setActiveCategory(key)}
              className={`flex-shrink-0 text-xs font-medium px-3 py-1.5 rounded-full transition-all duration-200 ${
                activeCategory === key
                  ? 'bg-brand-600 text-white shadow-sm'
                  : 'bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700'
              }`}
            >
              {emoji} {label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 lg:p-6">
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 max-w-6xl mx-auto">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-64 rounded-2xl bg-slate-800/50 shimmer" />
            ))}
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center h-48 text-center">
            <p className="text-slate-400 mb-4">{error}</p>
            <button onClick={() => fetchSchemes()} className="btn-primary text-sm">
              Try Again
            </button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-48 text-center">
            <span className="text-4xl mb-3">🔍</span>
            <p className="text-slate-400 text-sm">No schemes match your filter</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="text-brand-400 text-xs mt-2 hover:underline"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 max-w-6xl mx-auto">
            <AnimatePresence>
              {filtered.map((scheme, i) => (
                <motion.div
                  key={scheme.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className="h-full"
                >
                  <SchemeCard
                    scheme={scheme}
                    onChat={() => handleChatWithScheme(scheme)}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
