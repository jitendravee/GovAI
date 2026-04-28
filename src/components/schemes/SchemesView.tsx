'use client';

import { useEffect, useState } from 'react';
import { useUser } from '@clerk/nextjs';
import { motion, AnimatePresence } from 'framer-motion';
import { useSchemesStore } from '@/store/schemes';
import { useChatStore } from '@/store/chat';
import { useUIStore } from '@/store/ui';
import { GovernmentScheme, UserProfile } from '@/types';
import { SchemeCard } from './SchemeCard';
import { FiRefreshCw, FiMessageSquare, FiSearch } from 'react-icons/fi';

const CATEGORY_LABELS: Record<string, { label: string; emoji: string }> = {
  all: { label: 'All', emoji: '🗂️' },
  agriculture: { label: 'Agriculture', emoji: '🌾' },
  education: { label: 'Education', emoji: '📚' },
  health: { label: 'Health', emoji: '🏥' },
  women: { label: 'Women', emoji: '👩' },
  housing: { label: 'Housing', emoji: '🏠' },
  employment: { label: 'Employment', emoji: '💼' },
  social: { label: 'Social', emoji: '🤝' },
  financial: { label: 'Financial', emoji: '💰' },
};

export function SchemesView() {
  const { user } = useUser();
  const { schemes, isLoading, setSchemes, setLoading, lastFetchedFor, setLastFetchedFor } = useSchemesStore();
  const { addChat } = useChatStore();
  const { setActiveTab } = useUIStore();
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [error, setError] = useState<string | null>(null);

  const fetchSchemes = async (force = false) => {
    if (!user) return;
    if (!force && lastFetchedFor === user.id && schemes.length > 0) return;

    setLoading(true);
    setError(null);

    try {
      const stored = localStorage.getItem('govai-profile');
      const userProfile: UserProfile = stored ? JSON.parse(stored) : {};

      const res = await fetch('/api/schemes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userProfile }),
      });

      if (!res.ok) throw new Error('Failed to fetch schemes');

      const data = await res.json();
      if (data.schemes && Array.isArray(data.schemes)) {
        setSchemes(data.schemes);
        setLastFetchedFor(user.id);
      }
    } catch (err) {
      setError('Could not load schemes. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSchemes();
  }, [user?.id]);

  const handleChatWithScheme = (scheme: GovernmentScheme) => {
    const chatId = addChat({
      schemeName: scheme.name,
      schemeId: scheme.id,
      category: scheme.category,
    });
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
      <div className="border-b border-slate-800 bg-slate-900/50 px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="font-display text-lg font-bold text-white">My Schemes</h2>
            <p className="text-slate-400 text-xs mt-0.5">
              Personalized based on your profile
            </p>
          </div>
          <button
            onClick={() => fetchSchemes(true)}
            disabled={isLoading}
            className="flex items-center gap-2 text-sm text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 px-3 py-2 rounded-xl transition-all disabled:opacity-50"
          >
            <FiRefreshCw size={14} className={isLoading ? 'animate-spin' : ''} />
            Refresh
          </button>
        </div>

        {/* Search */}
        <div className="relative mb-4">
          <FiSearch size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Search schemes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 text-white placeholder-slate-500 text-sm rounded-xl pl-9 pr-4 py-2.5 focus:outline-none focus:border-brand-500/60 transition-all"
          />
        </div>

        {/* Category filter */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {Object.entries(CATEGORY_LABELS).map(([key, { label, emoji }]) => (
            <button
              key={key}
              onClick={() => setActiveCategory(key)}
              className={`flex-shrink-0 text-xs px-3 py-1.5 rounded-full transition-all duration-200 ${
                activeCategory === key
                  ? 'bg-brand-600 text-white'
                  : 'bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700'
              }`}
            >
              {emoji} {label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-48 rounded-2xl bg-slate-800/50 shimmer" />
            ))}
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center h-48 text-center">
            <p className="text-slate-400 mb-4">{error}</p>
            <button onClick={() => fetchSchemes(true)} className="btn-primary text-sm">
              Try Again
            </button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-48 text-center">
            <span className="text-4xl mb-3">🔍</span>
            <p className="text-slate-400 text-sm">No schemes found</p>
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="text-brand-400 text-sm mt-2 hover:underline">
                Clear search
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
            <AnimatePresence>
              {filtered.map((scheme, i) => (
                <motion.div
                  key={scheme.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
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
