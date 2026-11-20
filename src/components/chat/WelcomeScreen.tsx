'use client';

import { useUIStore } from '@/store/ui';
import { TEST_CASE_SCENARIOS } from '@/lib/gov-data';
import { FiZap, FiFileText, FiAward, FiSliders, FiActivity, FiArrowRight } from 'react-icons/fi';

interface WelcomeScreenProps {
  onSelect: (text: string, autoSend?: boolean) => void;
}

const ORIENTED_CATEGORIES = [
  {
    title: 'Scheme Eligibility & Benefits',
    icon: FiAward,
    color: 'text-gov-saffron',
    prompts: [
      'Which government schemes am I eligible for based on my profile and documents?',
      'How do I apply for PM Kisan Samman Nidhi (₹6,000/yr) and Kisan Credit Card?',
      'How can my family get the ₹5 Lakh Ayushman Bharat PM-JAY health card?',
    ],
  },
  {
    title: 'Missing Documents & Certificates',
    icon: FiFileText,
    color: 'text-brand-400',
    prompts: [
      'How do I get an Income Certificate (Aay Praman Patra) online and at CSC?',
      'Step-by-step process to apply for an OBC Non-Creamy Layer Caste Certificate',
      'I want to apply for NSP Post-Matric Scholarship but I am missing my Income Certificate',
    ],
  },
  {
    title: 'Housing, Women & Business Loans',
    icon: FiZap,
    color: 'text-emerald-400',
    prompts: [
      'How to apply for PM Ujjwala Yojana 2.0 free LPG cylinder and PM Awas Yojana?',
      'Compare PM Vishwakarma Yojana vs PM Mudra Loan for a self-employed artisan',
      'How to get ₹78,000 rooftop solar subsidy under PM Surya Ghar Muft Bijli Yojana?',
    ],
  },
];

export function WelcomeScreen({ onSelect }: WelcomeScreenProps) {
  const { userProfile, setProfileModalOpen, setActiveTab, setUserProfile } = useUIStore();

  const docsCount = [
    userProfile.hasAadhaar,
    userProfile.hasPan,
    userProfile.hasRationCard,
    userProfile.hasBankAccount,
    userProfile.hasIncomeCertificate,
    userProfile.hasCasteCertificate,
    userProfile.hasDomicileCertificate,
    userProfile.hasLandRecords,
  ].filter(Boolean).length;

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 py-8 min-h-full max-w-5xl mx-auto">
      {/* Hero */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-600/15 border border-brand-500/30 text-brand-300 text-xs font-medium mb-3">
          <span>🇮🇳</span>
          <span>Citizen-Oriented Scheme & Document Intelligence</span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-2">
          Namaste! How can GovAI assist you today?
        </h2>
        <div className="tricolor-bar w-20 mx-auto rounded-full mb-3" />
        <p className="text-slate-400 text-xs sm:text-sm max-w-xl mx-auto">
          Check scheme eligibility, verify your required document checklist, get step-by-step instructions for missing certificates, and apply on official <code className="text-brand-300">.gov.in</code> portals.
        </p>
      </div>

      {/* Active Citizen Orientation Bar */}
      <div className="w-full max-w-4xl bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 mb-6 flex flex-wrap items-center justify-between gap-3 shadow-lg">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-slate-400 font-medium">Active Citizen Context:</span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-white font-semibold capitalize">
            👤 {userProfile.age ? `${userProfile.age} yrs` : 'Adult'} • {userProfile.gender || 'Citizen'}
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-brand-300 font-semibold uppercase">
            🏷️ {userProfile.category || 'General'}
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-amber-300 font-semibold capitalize">
            💼 {userProfile.occupation || 'Citizen'}
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-200 font-medium">
            📍 {userProfile.state || 'India'}
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-semibold">
            🪪 {docsCount}/8 Docs in Wallet
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setProfileModalOpen(true)}
            className="text-xs px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 flex items-center gap-1.5 transition-all"
          >
            <FiSliders size={12} /> Edit Profile / Docs
          </button>
          <button
            onClick={() => setActiveTab('testcases')}
            className="text-xs px-3 py-1.5 rounded-xl bg-brand-600/20 hover:bg-brand-600/30 text-brand-300 border border-brand-500/30 flex items-center gap-1.5 transition-all font-medium"
          >
            <FiActivity size={12} /> Test Cases ({TEST_CASE_SCENARIOS.length})
          </button>
        </div>
      </div>

      {/* Three Oriented Columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-4xl mb-6">
        {ORIENTED_CATEGORIES.map((col, idx) => (
          <div
            key={idx}
            className="bg-slate-900/70 rounded-2xl p-4 border border-slate-800 flex flex-col"
          >
            <div className="flex items-center gap-2 mb-3">
              <col.icon size={15} className={col.color} />
              <span className="text-xs font-bold text-white tracking-wide">{col.title}</span>
            </div>
            <div className="space-y-2 flex-1">
              {col.prompts.map((prompt, i) => (
                <button
                  key={i}
                  onClick={() => onSelect(prompt, true)}
                  className="w-full text-left text-xs text-slate-300 hover:text-white bg-slate-800/60 hover:bg-brand-600/20 border border-slate-700/60 hover:border-brand-500/40 rounded-xl px-3 py-2.5 transition-all duration-150 leading-relaxed group flex items-start justify-between gap-2"
                >
                  <span>&ldquo;{prompt}&rdquo;</span>
                  <FiArrowRight
                    size={13}
                    className="flex-shrink-0 mt-0.5 text-slate-500 group-hover:text-brand-400 transition-colors"
                  />
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* 1-Click Test Case Scenarios Bar */}
      <div className="w-full max-w-4xl">
        <div className="flex items-center justify-between mb-2 px-1">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            ⚡ Quick Citizen Test Cases (Loads Persona Profile + Runs Answer)
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {TEST_CASE_SCENARIOS.slice(0, 3).map((tc) => (
            <button
              key={tc.id}
              onClick={() => {
                setUserProfile(tc.profile);
                onSelect(tc.prompt, true);
              }}
              className="text-left p-3 rounded-xl bg-slate-900/60 hover:bg-slate-800 border border-slate-800 hover:border-brand-500/50 transition-all group"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-bold text-brand-400 uppercase">{tc.badge}</span>
                <span className="text-[10px] text-slate-500 group-hover:text-slate-300">{tc.category}</span>
              </div>
              <p className="text-xs font-semibold text-white truncate">{tc.title}</p>
              <p className="text-[11px] text-slate-400 truncate mt-0.5">{tc.personaName}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
