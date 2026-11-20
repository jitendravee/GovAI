'use client';

import { useUIStore } from '@/store/ui';
import { useSchemesStore } from '@/store/schemes';
import { AI_MODELS, TEST_CASE_SCENARIOS } from '@/lib/gov-data';
import { UserProfile } from '@/types';
import { FiX, FiCheck, FiUser, FiFileText, FiCpu, FiZap } from 'react-icons/fi';
import { useState } from 'react';

const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Delhi', 'Jammu & Kashmir', 'Ladakh', 'Puducherry', 'Chandigarh',
];

const WALLET_DOCS: { key: keyof UserProfile; label: string; icon: string; desc: string }[] = [
  { key: 'hasAadhaar', label: 'Aadhaar Card', icon: '🪪', desc: '12-digit UIDAI identity' },
  { key: 'hasPan', label: 'PAN Card', icon: '💳', desc: 'Income Tax e-PAN / PVC' },
  { key: 'hasRationCard', label: 'Ration Card', icon: '🌾', desc: 'NFSA / BPL / PHH Family ID' },
  { key: 'hasBankAccount', label: 'Bank Account (DBT)', icon: '🏦', desc: 'NPCI Aadhaar-seeded account' },
  { key: 'hasIncomeCertificate', label: 'Income Certificate', icon: '📄', desc: 'Tehsildar Aay Praman Patra' },
  { key: 'hasCasteCertificate', label: 'Caste Certificate', icon: '📜', desc: 'OBC-NCL / SC / ST Certificate' },
  { key: 'hasDomicileCertificate', label: 'Domicile Certificate', icon: '🏡', desc: 'State Residence Proof' },
  { key: 'hasLandRecords', label: 'Land Records (7/12)', icon: '🚜', desc: 'Khasra / Khatauni / 7-12' },
];

export function ProfileModal() {
  const {
    isProfileModalOpen,
    setProfileModalOpen,
    userProfile,
    updateUserProfile,
    setUserProfile,
    selectedModel,
    setSelectedModel,
    customApiKey,
    setCustomApiKey,
  } = useUIStore();
  const { setLastFetchedFor } = useSchemesStore();
  const [section, setSection] = useState<'profile' | 'wallet' | 'model'>('profile');

  if (!isProfileModalOpen) return null;

  const handleApplyPersona = (profile: UserProfile) => {
    setUserProfile(profile);
    setLastFetchedFor('');
  };

  const docsCount = WALLET_DOCS.filter((d) => Boolean(userProfile[d.key])).length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="w-full max-w-2xl bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Top bar */}
        <div className="tricolor-bar w-full" />
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
          <div>
            <h2 className="font-display text-lg font-bold text-white">
              Citizen Profile, Document Wallet & AI Model
            </h2>
            <p className="text-xs text-slate-400">
              GovAI uses this data to auto-verify eligibility and skip repetitive questions
            </p>
          </div>
          <button
            onClick={() => setProfileModalOpen(false)}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
          >
            <FiX size={18} />
          </button>
        </div>

        {/* Section Tabs */}
        <div className="flex gap-2 px-6 pt-3 border-b border-slate-800 bg-slate-950/40">
          {[
            { id: 'profile' as const, label: 'Citizen Profile', icon: FiUser },
            { id: 'wallet' as const, label: `Document Wallet (${docsCount}/8)`, icon: FiFileText },
            { id: 'model' as const, label: 'AI Model & Engine', icon: FiCpu },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSection(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-t-xl border-b-2 transition-all ${
                section === tab.id
                  ? 'border-brand-500 text-brand-400 bg-brand-600/10'
                  : 'border-transparent text-slate-400 hover:text-white'
              }`}
            >
              <tab.icon size={14} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {section === 'profile' && (
            <>
              {/* Quick Persona Presets */}
              <div className="bg-slate-800/40 border border-slate-700/60 rounded-xl p-3.5">
                <div className="flex items-center gap-2 mb-2.5">
                  <FiZap size={13} className="text-gov-saffron" />
                  <span className="text-xs font-semibold text-slate-200 uppercase tracking-wider">
                    1-Click Citizen Persona Presets (For Quick Orientation & Testing)
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {TEST_CASE_SCENARIOS.map((tc) => (
                    <button
                      key={tc.id}
                      onClick={() => handleApplyPersona(tc.profile)}
                      className="text-xs px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-brand-600/20 border border-slate-700 hover:border-brand-500/50 text-slate-300 hover:text-white transition-all"
                    >
                      {tc.personaName}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-slate-400 mb-1 block">Age (Years)</label>
                  <input
                    type="number"
                    className="input-field py-2 text-sm"
                    value={userProfile.age || ''}
                    onChange={(e) => updateUserProfile({ age: parseInt(e.target.value) || undefined })}
                    placeholder="e.g. 28"
                  />
                </div>

                <div>
                  <label className="text-xs text-slate-400 mb-1 block">Gender</label>
                  <select
                    className="input-field py-2 text-sm"
                    value={userProfile.gender || ''}
                    onChange={(e) =>
                      updateUserProfile({ gender: (e.target.value as UserProfile['gender']) || undefined })
                    }
                  >
                    <option value="">Select gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs text-slate-400 mb-1 block">State / UT</label>
                  <select
                    className="input-field py-2 text-sm"
                    value={userProfile.state || ''}
                    onChange={(e) => updateUserProfile({ state: e.target.value })}
                  >
                    <option value="">Select State</option>
                    {INDIAN_STATES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs text-slate-400 mb-1 block">District</label>
                  <input
                    type="text"
                    className="input-field py-2 text-sm"
                    value={userProfile.district || ''}
                    onChange={(e) => updateUserProfile({ district: e.target.value })}
                    placeholder="e.g. Nashik, Lucknow"
                  />
                </div>

                <div>
                  <label className="text-xs text-slate-400 mb-1 block">Social Category</label>
                  <select
                    className="input-field py-2 text-sm"
                    value={userProfile.category || ''}
                    onChange={(e) =>
                      updateUserProfile({ category: (e.target.value as UserProfile['category']) || undefined })
                    }
                  >
                    <option value="">Select Category</option>
                    <option value="general">General</option>
                    <option value="ews">EWS (Economically Weaker Section)</option>
                    <option value="obc">OBC (Other Backward Class)</option>
                    <option value="sc">SC (Scheduled Caste)</option>
                    <option value="st">ST (Scheduled Tribe)</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs text-slate-400 mb-1 block">Occupation</label>
                  <select
                    className="input-field py-2 text-sm"
                    value={userProfile.occupation || ''}
                    onChange={(e) => updateUserProfile({ occupation: e.target.value })}
                  >
                    <option value="">Select Occupation</option>
                    <option value="farmer">Farmer / Agriculturist</option>
                    <option value="student">Student</option>
                    <option value="self-employed">Self-Employed / Artisan</option>
                    <option value="daily-wage">Daily Wage / Unorganized Worker</option>
                    <option value="homemaker">Homemaker</option>
                    <option value="business">Small Business / Shopkeeper</option>
                    <option value="salaried">Salaried Employee</option>
                    <option value="unemployed">Unemployed / Job Seeker</option>
                    <option value="retired">Retired / Senior Citizen</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs text-slate-400 mb-1 block">Annual Family Income</label>
                  <select
                    className="input-field py-2 text-sm"
                    value={userProfile.income || ''}
                    onChange={(e) => updateUserProfile({ income: e.target.value })}
                  >
                    <option value="">Select Income Range</option>
                    <option value="below-1L">Below ₹1,00,000 (BPL / Antyodaya)</option>
                    <option value="1L-3L">₹1,00,000 – ₹3,00,000 (EWS)</option>
                    <option value="3L-5L">₹3,00,000 – ₹5,00,000 (LIG)</option>
                    <option value="5L-10L">₹5,00,000 – ₹10,00,000</option>
                    <option value="above-25L">Above ₹10,00,000</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs text-slate-400 mb-1 block">Marital Status</label>
                  <select
                    className="input-field py-2 text-sm"
                    value={userProfile.maritalStatus || ''}
                    onChange={(e) =>
                      updateUserProfile({
                        maritalStatus: (e.target.value as UserProfile['maritalStatus']) || undefined,
                      })
                    }
                  >
                    <option value="">Select Status</option>
                    <option value="single">Single</option>
                    <option value="married">Married</option>
                    <option value="widowed">Widowed</option>
                    <option value="divorced">Divorced</option>
                  </select>
                </div>
              </div>
            </>
          )}

          {section === 'wallet' && (
            <div className="space-y-3">
              <p className="text-xs text-slate-400">
                Toggle the official documents you currently possess. When a required document is unchecked, GovAI will automatically show you how to obtain it!
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {WALLET_DOCS.map((doc) => {
                  const active = Boolean(userProfile[doc.key]);
                  return (
                    <button
                      key={doc.key}
                      type="button"
                      onClick={() => updateUserProfile({ [doc.key]: !active })}
                      className={`flex items-center justify-between p-3.5 rounded-xl border text-left transition-all ${
                        active
                          ? 'bg-emerald-500/10 border-emerald-500/40 text-white'
                          : 'bg-slate-800/50 border-slate-700/70 text-slate-400 hover:border-slate-600'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xl">{doc.icon}</span>
                        <div>
                          <p className="text-xs font-semibold text-white">{doc.label}</p>
                          <p className="text-[11px] text-slate-400">{doc.desc}</p>
                        </div>
                      </div>
                      <span
                        className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                          active
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                            : 'bg-red-500/10 text-red-400 border border-red-500/20'
                        }`}
                      >
                        {active ? '✅ Have' : '❌ Missing'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {section === 'model' && (
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2 block">
                  Select AI Model Engine
                </label>
                <div className="space-y-2">
                  {AI_MODELS.map((m) => {
                    const isSelected = selectedModel === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setSelectedModel(m.id)}
                        className={`w-full flex items-start justify-between p-3.5 rounded-xl border text-left transition-all ${
                          isSelected
                            ? 'bg-brand-600/15 border-brand-500/60'
                            : 'bg-slate-800/50 border-slate-700/60 hover:border-slate-600'
                        }`}
                      >
                        <div className="pr-3">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold text-white">{m.name}</span>
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-brand-600/30 text-brand-300 font-medium">
                              {m.badge}
                            </span>
                            <span className="text-[11px] text-slate-500">{m.provider}</span>
                          </div>
                          <p className="text-xs text-slate-400 mt-1">{m.description}</p>
                        </div>
                        <div
                          className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                            isSelected ? 'bg-brand-600 text-white' : 'border border-slate-600'
                          }`}
                        >
                          {isSelected && <FiCheck size={12} />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800">
                <label className="text-xs font-medium text-slate-300 mb-1 block">
                  Custom OpenRouter API Key (Optional)
                </label>
                <input
                  type="password"
                  className="input-field py-2 text-xs font-mono"
                  placeholder="sk-or-v1-... (Leave blank to use built-in zero-key reasoning engine)"
                  value={customApiKey}
                  onChange={(e) => setCustomApiKey(e.target.value)}
                />
                <p className="text-[11px] text-slate-500 mt-1">
                  GovAI automatically routes through the built-in Free Reasoning LLM & Verified Indian Schemes Knowledge Engine if no OpenRouter key is provided or if a key expires.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-3.5 border-t border-slate-800 bg-slate-950/60">
          <div className="text-xs text-slate-400">
            Active: <span className="text-white font-medium">{userProfile.occupation || 'Citizen'}</span> •{' '}
            <span className="text-white font-medium">{userProfile.state || 'India'}</span> •{' '}
            <span className="text-emerald-400 font-medium">{docsCount}/8 Docs Ready</span>
          </div>
          <button
            onClick={() => {
              setLastFetchedFor('');
              setProfileModalOpen(false);
            }}
            className="btn-primary text-xs px-5 py-2 flex items-center gap-1.5"
          >
            <FiCheck size={14} /> Save & Apply
          </button>
        </div>
      </div>
    </div>
  );
}

