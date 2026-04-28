'use client';

import { FiZap, FiSun, FiAlertTriangle } from 'react-icons/fi';

interface WelcomeScreenProps {
  onSelect: (text: string) => void;
}

const EXAMPLES = [
  'Which government schemes am I eligible for?',
  'How can I apply for Ujjwala Yojana?',
  'What documents are required for Ayushman Bharat?',
  'Suggest schemes for farmers in Maharashtra',
  'How to get PM Awas Yojana for my family?',
  'What is PM Kisan Samman Nidhi?',
];

const CAPABILITIES = [
  'Finds schemes based on your profile',
  'Checks eligibility for central & state schemes',
  'Guides step-by-step application process',
  'Helps identify & obtain missing documents',
];

const LIMITATIONS = [
  'Eligibility subject to official verification',
  'Some schemes are state-specific',
  'Final approval by government authorities',
  'Always verify on official .gov.in websites',
];

export function WelcomeScreen({ onSelect }: WelcomeScreenProps) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 min-h-full">
      {/* Hero */}
      <div className="text-center mb-10">
        <div className="w-16 h-16 rounded-2xl bg-brand-600/20 border border-brand-500/30 flex items-center justify-center mx-auto mb-4">
          <span className="text-3xl">🏛️</span>
        </div>
        <h2 className="font-display text-2xl font-bold text-white mb-2">GovAI Assistant</h2>
        <div className="tricolor-bar w-16 mx-auto rounded-full mb-3" />
        <p className="text-slate-400 text-sm max-w-md">
          Your personal guide for Indian government schemes and benefits.
          Powered by AI, built for Bharat.
        </p>
      </div>

      {/* Three columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-2xl mb-8">
        <div className="bg-slate-800/40 rounded-xl p-4 border border-slate-700/50">
          <div className="flex items-center gap-2 mb-3">
            <FiSun size={14} className="text-gov-saffron" />
            <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Examples</span>
          </div>
          <div className="space-y-2">
            {EXAMPLES.slice(0, 3).map((ex, i) => (
              <button
                key={i}
                onClick={() => onSelect(ex)}
                className="w-full text-left text-xs text-slate-400 hover:text-white bg-slate-900/50 hover:bg-slate-700 rounded-lg px-3 py-2 transition-all duration-150 leading-relaxed"
              >
                "{ex}"
              </button>
            ))}
          </div>
        </div>

        <div className="bg-slate-800/40 rounded-xl p-4 border border-slate-700/50">
          <div className="flex items-center gap-2 mb-3">
            <FiZap size={14} className="text-brand-400" />
            <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Capabilities</span>
          </div>
          <div className="space-y-2">
            {CAPABILITIES.map((cap, i) => (
              <div key={i} className="flex items-start gap-2 text-xs text-slate-400">
                <span className="text-gov-green mt-0.5 flex-shrink-0">✓</span>
                {cap}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-800/40 rounded-xl p-4 border border-slate-700/50">
          <div className="flex items-center gap-2 mb-3">
            <FiAlertTriangle size={14} className="text-yellow-400" />
            <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Limitations</span>
          </div>
          <div className="space-y-2">
            {LIMITATIONS.map((lim, i) => (
              <div key={i} className="flex items-start gap-2 text-xs text-slate-400">
                <span className="text-yellow-500 mt-0.5 flex-shrink-0">⚠</span>
                {lim}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* More examples */}
      <div className="flex flex-wrap gap-2 justify-center max-w-xl">
        {EXAMPLES.slice(3).map((ex, i) => (
          <button
            key={i}
            onClick={() => onSelect(ex)}
            className="text-xs text-slate-400 hover:text-white border border-slate-700 hover:border-brand-500/50 hover:bg-brand-600/10 rounded-full px-4 py-1.5 transition-all duration-150"
          >
            {ex}
          </button>
        ))}
      </div>
    </div>
  );
}
