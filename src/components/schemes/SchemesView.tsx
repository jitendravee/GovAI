'use client';

import { useEffect, useState } from 'react';
import { useUser } from '@clerk/nextjs';
import { motion, AnimatePresence } from 'framer-motion';
import { useSchemesStore } from '@/store/schemes';
import { useChatStore } from '@/store/chat';
import { useUIStore } from '@/store/ui';
import { GovernmentScheme, UserProfile } from '@/types';
import { SchemeCard } from './SchemeCard';
import { FiRefreshCw, FiSearch, FiX } from 'react-icons/fi';

const CATEGORIES = [
  { id: 'all', label: 'All Schemes', emoji: '🗂️' },
  { id: 'agriculture', label: 'Agriculture', emoji: '🌾' },
  { id: 'education', label: 'Education', emoji: '📚' },
  { id: 'health', label: 'Health', emoji: '🏥' },
  { id: 'women', label: 'Women', emoji: '👩' },
  { id: 'housing', label: 'Housing', emoji: '🏠' },
  { id: 'employment', label: 'Employment', emoji: '💼' },
  { id: 'social', label: 'Social', emoji: '🤝' },
  { id: 'financial', label: 'Financial', emoji: '💰' },
];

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
    } catch {
      setError('Could not load schemes. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchSchemes(); }, [user?.id]);

  const handleChatWithScheme = (scheme: GovernmentScheme) => {
    addChat({ schemeName: scheme.name, schemeId: scheme.id, category: scheme.category });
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
    <div className="flex flex-col h-full" style={{ background: 'var(--navy)' }}>
      {/* Header */}
      <div className="flex-shrink-0 px-6 pt-5 pb-4" style={{ borderBottom: '1px solid var(--border)', background: 'var(--surface)' }}>
        <div className="flex items-start justify-between mb-5">
          <div>
            <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: '1.5rem', fontWeight: 400, color: 'var(--text-primary)', lineHeight: 1.2 }}>
              My Schemes
            </h2>
            <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>
              Personalised for your profile · {schemes.length} schemes found
            </p>
          </div>
          <button
            onClick={() => fetchSchemes(true)}
            disabled={isLoading}
            className="btn-ghost text-xs"
            style={{ border: '1px solid var(--border)' }}
          >
            <FiRefreshCw size={13} className={isLoading ? 'animate-spin' : ''} />
            Refresh
          </button>
        </div>

        {/* Search */}
        <div className="relative mb-4">
          <FiSearch size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
          <input
            type="text"
            placeholder="Search by name, category, or keyword..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input-base pl-10 pr-9"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 rounded"
              style={{ color: 'var(--text-muted)' }}
            >
              <FiX size={13} />
            </button>
          )}
        </div>

        {/* Category chips */}
        <div className="flex gap-2 overflow-x-auto scrollbar-hide">
          {CATEGORIES.map(({ id, label, emoji }) => (
            <button
              key={id}
              onClick={() => setActiveCategory(id)}
              className="flex-shrink-0 text-xs px-3 py-1.5 rounded-full font-medium transition-all duration-150"
              style={{
                background: activeCategory === id ? 'var(--saffron)' : 'var(--surface-3)',
                color: activeCategory === id ? 'white' : 'var(--text-secondary)',
                border: `1px solid ${activeCategory === id ? 'var(--saffron)' : 'var(--border)'}`,
              }}
            >
              {emoji} {label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-5">
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-64 rounded-2xl shimmer" />
            ))}
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center h-64 text-center">
            <div className="text-3xl mb-4">😔</div>
            <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>{error}</p>
            <button onClick={() => fetchSchemes(true)} className="btn-primary">
              Try Again
            </button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-center">
            <div className="text-3xl mb-4">🔍</div>
            <p className="text-sm mb-2" style={{ color: 'var(--text-secondary)' }}>No schemes match your search</p>
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="text-sm" style={{ color: 'var(--saffron)' }}>
                Clear search
              </button>
            )}
          </div>
        ) : (
          <>
            {searchQuery && (
              <p className="text-xs mb-4" style={{ color: 'var(--text-muted)' }}>
                {filtered.length} result{filtered.length !== 1 ? 's' : ''} for "{searchQuery}"
              </p>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              <AnimatePresence>
                {filtered.map((scheme, i) => (
                  <motion.div
                    key={scheme.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.03 }}
                  >
                    <SchemeCard scheme={scheme} onChat={() => handleChatWithScheme(scheme)} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
