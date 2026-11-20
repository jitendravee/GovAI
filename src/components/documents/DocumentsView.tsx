'use client';

import { useState } from 'react';
import { DOCUMENT_GUIDES } from '@/lib/gov-data';
import { useUIStore } from '@/store/ui';
import { useChatStore } from '@/store/chat';
import { DocumentGuide, UserProfile } from '@/types';
import { FiExternalLink, FiMessageSquare, FiCheckCircle, FiAlertCircle, FiClock, FiTag } from 'react-icons/fi';
import { motion } from 'framer-motion';

const DOC_PROFILE_KEY_MAP: Record<string, keyof UserProfile> = {
  'income-certificate': 'hasIncomeCertificate',
  'caste-certificate': 'hasCasteCertificate',
  'domicile-certificate': 'hasDomicileCertificate',
  'aadhaar-card': 'hasAadhaar',
  'ration-card': 'hasRationCard',
  'pan-card': 'hasPan',
};

export function DocumentsView() {
  const { userProfile, updateUserProfile, setActiveTab } = useUIStore();
  const { addChat } = useChatStore();
  const [selectedDoc, setSelectedDoc] = useState<DocumentGuide>(DOCUMENT_GUIDES[0]);

  const handleAskAIForDocument = (doc: DocumentGuide) => {
    addChat({
      schemeName: `${doc.name} Application Guide`,
      schemeId: doc.id,
      category: 'document-assistance',
    });
    setActiveTab('chat');
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="border-b border-slate-800 bg-slate-900/60 px-6 py-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-bold text-white">
            Official Document & Certificate Assistant
          </h2>
          <p className="text-slate-400 text-xs mt-0.5">
            Step-by-step online e-District & offline CSC/Tehsil procedures for missing certificates
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs bg-slate-800/80 border border-slate-700 px-3 py-1.5 rounded-xl text-slate-300">
          <span>📍 State Portal Context:</span>
          <span className="text-brand-400 font-semibold">{userProfile.state || 'All India'}</span>
        </div>
      </div>

      {/* Main Split View */}
      <div className="flex-1 overflow-y-auto p-4 lg:p-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 max-w-6xl mx-auto">
          {/* Left: Document List & Wallet Status */}
          <div className="lg:col-span-5 space-y-2.5">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-1 mb-2">
              Essential Citizen Documents
            </p>
            {DOCUMENT_GUIDES.map((doc) => {
              const profileKey = DOC_PROFILE_KEY_MAP[doc.id];
              const hasDoc = profileKey ? Boolean(userProfile[profileKey]) : false;
              const isSelected = selectedDoc.id === doc.id;

              return (
                <div
                  key={doc.id}
                  onClick={() => setSelectedDoc(doc)}
                  className={`p-3.5 rounded-2xl border cursor-pointer transition-all duration-200 ${
                    isSelected
                      ? 'bg-brand-600/15 border-brand-500/60 shadow-lg shadow-brand-950/40'
                      : 'bg-slate-800/50 border-slate-700/60 hover:border-slate-600 hover:bg-slate-800/80'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-3">
                      <span className="text-2xl mt-0.5">{doc.icon}</span>
                      <div>
                        <h3 className="text-sm font-semibold text-white leading-snug">{doc.name}</h3>
                        <p className="text-xs text-slate-400 mt-0.5">{doc.authority}</p>
                      </div>
                    </div>
                    {profileKey && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          updateUserProfile({ [profileKey]: !hasDoc });
                        }}
                        title="Toggle in your Document Wallet"
                        className={`flex-shrink-0 text-[11px] font-semibold px-2.5 py-1 rounded-full border transition-all ${
                          hasDoc
                            ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                            : 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                        }`}
                      >
                        {hasDoc ? '✅ In Wallet' : '❌ Missing'}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Detailed Step-by-Step Guide */}
          <div className="lg:col-span-7">
            <motion.div
              key={selectedDoc.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="bg-slate-900/90 border border-slate-700/80 rounded-2xl p-6 space-y-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-brand-600/20 border border-brand-500/30 flex items-center justify-center text-2xl">
                    {selectedDoc.icon}
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">{selectedDoc.name}</h3>
                    <p className="text-xs text-slate-400">Issued by: {selectedDoc.authority}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleAskAIForDocument(selectedDoc)}
                    className="btn-primary text-xs flex items-center gap-1.5"
                  >
                    <FiMessageSquare size={13} /> Ask GovAI to Guide Me
                  </button>
                  <a
                    href={selectedDoc.portalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-all"
                    title="Open Official Portal"
                  >
                    <FiExternalLink size={15} />
                  </a>
                </div>
              </div>

              {/* Meta badges */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex items-center gap-2.5 bg-slate-800/60 border border-slate-700/50 rounded-xl px-3.5 py-2.5">
                  <FiClock className="text-brand-400 flex-shrink-0" size={16} />
                  <div>
                    <p className="text-[11px] text-slate-400">Processing Timeline</p>
                    <p className="text-xs font-semibold text-white">{selectedDoc.processingTime}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 bg-slate-800/60 border border-slate-700/50 rounded-xl px-3.5 py-2.5">
                  <FiTag className="text-gov-saffron flex-shrink-0" size={16} />
                  <div>
                    <p className="text-[11px] text-slate-400">Official Government Fee</p>
                    <p className="text-xs font-semibold text-white">{selectedDoc.fee}</p>
                  </div>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">{selectedDoc.description}</p>

              {/* Required Supporting Proofs */}
              <div className="bg-slate-800/40 border border-slate-700/60 rounded-xl p-4">
                <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                  <FiCheckCircle className="text-emerald-400" size={14} /> Supporting Proofs Needed
                </h4>
                <ul className="space-y-1.5">
                  {selectedDoc.requiredProofs.map((proof, i) => (
                    <li key={i} className="text-xs text-slate-300 flex items-start gap-2">
                      <span className="text-brand-400 font-bold">•</span>
                      <span>{proof}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Online Step-by-Step */}
              <div>
                <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-2.5">
                  🌐 Online Application Steps (State e-District / Official Portal)
                </h4>
                <ol className="space-y-2">
                  {selectedDoc.onlineSteps.map((step, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-xs text-slate-300 bg-slate-800/30 border border-slate-800 rounded-xl p-2.5"
                    >
                      <span className="w-5 h-5 rounded-full bg-brand-600/30 text-brand-300 font-bold flex items-center justify-center flex-shrink-0 text-[11px]">
                        {i + 1}
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Offline Alternative */}
              <div className="bg-gov-saffron/10 border border-gov-saffron/20 rounded-xl p-3.5">
                <h4 className="text-xs font-semibold text-gov-saffron mb-1 flex items-center gap-1.5">
                  <FiAlertCircle size={13} /> Offline CSC / Tehsil Kendra Option
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {selectedDoc.offlineSteps.join(' ')}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

