'use client';

import { motion } from 'framer-motion';

interface WelcomeScreenProps {
  onSelect: (text: string) => void;
}

const PROMPTS = [
  { icon: '🌾', text: 'Find farming subsidies for small landholders in Maharashtra' },
  { icon: '🏥', text: 'What are my Ayushman Bharat benefits and how to enroll?' },
  { icon: '🏠', text: 'Am I eligible for PM Awas Yojana housing scheme?' },
  { icon: '📚', text: 'Education scholarships for OBC students in engineering' },
  { icon: '👩', text: 'Government schemes available for women entrepreneurs' },
  { icon: '💼', text: 'Startup India benefits and how to get registered' },
];

const FEATURES = [
  { label: 'Profile-based matching', desc: 'Schemes tailored to your demographics' },
  { label: 'Step-by-step guidance', desc: 'Application process explained clearly' },
  { label: 'Document checklist', desc: 'Know exactly what you need' },
  { label: '500+ Central & State schemes', desc: 'Comprehensive scheme database' },
];

export function WelcomeScreen({ onSelect }: WelcomeScreenProps) {
  return (
    <div className="flex flex-col items-center justify-start px-6 py-10 min-h-full max-w-3xl mx-auto">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-10 w-full"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium mb-6"
          style={{ background: 'var(--saffron-dim)', color: 'var(--saffron-light)', border: '1px solid rgba(255,107,0,0.2)' }}>
          <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: 'var(--saffron)' }} />
          AI-Powered Government Benefits Assistant
        </div>

        <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: '2rem', fontWeight: 400, color: 'var(--text-primary)', lineHeight: 1.2, marginBottom: '0.75rem' }}>
          Your guide to<br />
          <span style={{ color: 'var(--saffron)' }}>Bharat's schemes</span>
        </h2>

        <div className="tricolor-bar w-20 mx-auto rounded-full mb-4" />

        <p className="text-sm max-w-md mx-auto" style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
          Discover government benefits you're entitled to. Ask in plain language — Hindi or English — and get clear, actionable guidance.
        </p>
      </motion.div>

      {/* Feature pills */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="flex flex-wrap gap-2 justify-center mb-8"
      >
        {FEATURES.map((f, i) => (
          <div key={i} className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs"
            style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', color: 'var(--text-secondary)' }}>
            <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: 'var(--green)' }} />
            <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{f.label}</span>
            <span style={{ color: 'var(--text-muted)' }}>·</span>
            <span>{f.desc}</span>
          </div>
        ))}
      </motion.div>

      {/* Prompt suggestions */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="w-full"
      >
        <p className="text-xs font-semibold uppercase tracking-widest mb-3 text-center"
          style={{ color: 'var(--text-muted)' }}>
          Try asking
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {PROMPTS.map((p, i) => (
            <button
              key={i}
              onClick={() => onSelect(p.text)}
              className="flex items-center gap-3 px-4 py-3.5 rounded-xl text-left transition-all duration-200 text-sm group"
              style={{ background: 'var(--surface-2)', border: '1px solid var(--border)', color: 'var(--text-secondary)' }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,107,0,0.25)';
                (e.currentTarget as HTMLElement).style.background = 'var(--surface-3)';
                (e.currentTarget as HTMLElement).style.color = 'var(--text-primary)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
                (e.currentTarget as HTMLElement).style.background = 'var(--surface-2)';
                (e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)';
              }}
            >
              <span className="text-lg flex-shrink-0">{p.icon}</span>
              <span className="flex-1 leading-snug">{p.text}</span>
              <span className="flex-shrink-0 text-xs opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: 'var(--saffron)' }}>→</span>
            </button>
          ))}
        </div>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-xs mt-8 text-center"
        style={{ color: 'var(--text-muted)' }}
      >
        ⚠️ GovAI provides guidance only — always verify eligibility on official government portals
      </motion.p>
    </div>
  );
}
