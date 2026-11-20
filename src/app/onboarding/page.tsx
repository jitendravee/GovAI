'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@clerk/nextjs';
import { motion, AnimatePresence } from 'framer-motion';
import { UserProfile } from '@/types';
import { FiArrowRight, FiArrowLeft, FiCheck } from 'react-icons/fi';

const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Delhi', 'Jammu & Kashmir', 'Ladakh', 'Puducherry', 'Chandigarh',
];

const STEPS = [
  { id: 1, title: 'Personal Details', icon: '👤' },
  { id: 2, title: 'Location & Income', icon: '📍' },
  { id: 3, title: 'Documents', icon: '📄' },
];

export default function OnboardingPage() {
  const { user, isLoaded } = useUser();
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [saving, setSaving] = useState(false);
  const [profile, setProfile] = useState<UserProfile>({
    age: 28,
    gender: 'male',
    state: 'Maharashtra',
    district: '',
    income: '1L-3L',
    category: 'obc',
    occupation: 'farmer',
    maritalStatus: 'married',
    hasAadhaar: true,
    hasPan: true,
    hasRationCard: true,
    hasBankAccount: true,
    hasIncomeCertificate: false,
    hasCasteCertificate: false,
    hasDomicileCertificate: true,
    hasLandRecords: false,
  });

  const update = (key: keyof UserProfile, value: unknown) => {
    setProfile((p) => ({ ...p, [key]: value }));
  };

  const handleSubmit = async () => {
    setSaving(true);
    try {
      const completedProfile = { ...profile, isCompleted: true };
      await fetch('/api/profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(completedProfile),
      }).catch(() => {});
      localStorage.setItem('govai-profile', JSON.stringify(completedProfile));
      router.push('/dashboard');
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  if (!isLoaded) return null;

  const stepVariants = {
    enter: { opacity: 0, x: 30 },
    center: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -30 },
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-40 w-96 h-96 bg-brand-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-40 w-96 h-96 bg-gov-saffron/5 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-xl relative">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="tricolor-bar w-20 mx-auto rounded-full mb-4" />
          <h1 className="font-display text-2xl font-bold text-white">
            Welcome, {user?.firstName || 'there'}! 👋
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Help us find the best schemes for you
          </p>
        </div>

        {/* Steps indicator */}
        <div className="flex items-center justify-center gap-3 mb-8">
          {STEPS.map((s, i) => (
            <div key={s.id} className="flex items-center gap-3">
              <div
                className={`flex items-center justify-center w-9 h-9 rounded-full text-sm font-semibold transition-all duration-300 ${
                  step > s.id
                    ? 'bg-brand-600 text-white'
                    : step === s.id
                    ? 'bg-brand-600 text-white ring-4 ring-brand-600/20'
                    : 'bg-slate-800 text-slate-500'
                }`}
              >
                {step > s.id ? <FiCheck size={14} /> : s.icon}
              </div>
              {i < STEPS.length - 1 && (
                <div
                  className={`h-0.5 w-12 rounded transition-all duration-300 ${
                    step > s.id ? 'bg-brand-600' : 'bg-slate-700'
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Card */}
        <div className="glass rounded-2xl p-6 shadow-2xl shadow-black/50">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                variants={stepVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.25 }}
                className="space-y-4"
              >
                <h2 className="font-display text-lg font-semibold text-white mb-4">
                  Personal Details
                </h2>

                <div>
                  <label className="text-sm text-slate-400 mb-1.5 block">Age</label>
                  <input
                    type="number"
                    className="input-field"
                    placeholder="Enter your age"
                    value={profile.age || ''}
                    onChange={(e) => update('age', parseInt(e.target.value) || undefined)}
                  />
                </div>

                <div>
                  <label className="text-sm text-slate-400 mb-1.5 block">Gender</label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['male', 'female', 'other'] as const).map((g) => (
                      <button
                        key={g}
                        onClick={() => update('gender', g)}
                        className={`py-2.5 rounded-xl text-sm font-medium capitalize transition-all ${
                          profile.gender === g
                            ? 'bg-brand-600 text-white'
                            : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                        }`}
                      >
                        {g === 'male' ? '👨 Male' : g === 'female' ? '👩 Female' : '🧑 Other'}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm text-slate-400 mb-1.5 block">Category</label>
                  <div className="grid grid-cols-2 gap-2">
                    {(['general', 'obc', 'sc', 'st'] as const).map((cat) => (
                      <button
                        key={cat}
                        onClick={() => update('category', cat)}
                        className={`py-2.5 rounded-xl text-sm font-medium uppercase transition-all ${
                          profile.category === cat
                            ? 'bg-brand-600 text-white'
                            : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm text-slate-400 mb-1.5 block">Occupation</label>
                  <select
                    className="input-field"
                    value={profile.occupation}
                    onChange={(e) => update('occupation', e.target.value)}
                  >
                    <option value="">Select occupation</option>
                    <option value="farmer">Farmer</option>
                    <option value="student">Student</option>
                    <option value="salaried">Salaried Employee</option>
                    <option value="self-employed">Self Employed</option>
                    <option value="business">Business Owner</option>
                    <option value="homemaker">Homemaker</option>
                    <option value="daily-wage">Daily Wage Worker</option>
                    <option value="unemployed">Unemployed</option>
                    <option value="retired">Retired</option>
                  </select>
                </div>

                <div>
                  <label className="text-sm text-slate-400 mb-1.5 block">Marital Status</label>
                  <div className="grid grid-cols-2 gap-2">
                    {(['single', 'married', 'widowed', 'divorced'] as const).map((ms) => (
                      <button
                        key={ms}
                        onClick={() => update('maritalStatus', ms)}
                        className={`py-2.5 rounded-xl text-sm font-medium capitalize transition-all ${
                          profile.maritalStatus === ms
                            ? 'bg-brand-600 text-white'
                            : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                        }`}
                      >
                        {ms}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                variants={stepVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.25 }}
                className="space-y-4"
              >
                <h2 className="font-display text-lg font-semibold text-white mb-4">
                  Location & Income
                </h2>

                <div>
                  <label className="text-sm text-slate-400 mb-1.5 block">State</label>
                  <select
                    className="input-field"
                    value={profile.state}
                    onChange={(e) => update('state', e.target.value)}
                  >
                    <option value="">Select your state</option>
                    {INDIAN_STATES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-sm text-slate-400 mb-1.5 block">District</label>
                  <input
                    type="text"
                    className="input-field"
                    placeholder="Enter your district"
                    value={profile.district}
                    onChange={(e) => update('district', e.target.value)}
                  />
                </div>

                <div>
                  <label className="text-sm text-slate-400 mb-1.5 block">Annual Household Income</label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { label: 'Below ₹1L', value: 'below-1L' },
                      { label: '₹1L – ₹3L', value: '1L-3L' },
                      { label: '₹3L – ₹5L', value: '3L-5L' },
                      { label: '₹5L – ₹10L', value: '5L-10L' },
                      { label: '₹10L – ₹25L', value: '10L-25L' },
                      { label: 'Above ₹25L', value: 'above-25L' },
                    ].map((inc) => (
                      <button
                        key={inc.value}
                        onClick={() => update('income', inc.value)}
                        className={`py-2.5 rounded-xl text-sm font-medium transition-all ${
                          profile.income === inc.value
                            ? 'bg-brand-600 text-white'
                            : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                        }`}
                      >
                        {inc.label}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                variants={stepVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.25 }}
                className="space-y-4"
              >
                <h2 className="font-display text-lg font-semibold text-white mb-1">
                  Documents You Have
                </h2>
                <p className="text-slate-400 text-sm mb-4">
                  This helps us guide you accurately. Toggle what you have.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {[
                    { key: 'hasAadhaar' as const, label: 'Aadhaar Card', icon: '🪪', desc: 'UIDAI 12-digit ID' },
                    { key: 'hasPan' as const, label: 'PAN Card', icon: '💳', desc: 'Income Tax e-PAN' },
                    { key: 'hasRationCard' as const, label: 'Ration Card', icon: '🌾', desc: 'NFSA / BPL Family ID' },
                    { key: 'hasBankAccount' as const, label: 'Bank Account', icon: '🏦', desc: 'DBT-linked account' },
                    { key: 'hasIncomeCertificate' as const, label: 'Income Certificate', icon: '📄', desc: 'Aay Praman Patra' },
                    { key: 'hasCasteCertificate' as const, label: 'Caste Certificate', icon: '📜', desc: 'OBC / SC / ST Cert' },
                    { key: 'hasDomicileCertificate' as const, label: 'Domicile Certificate', icon: '🏡', desc: 'State Residence Proof' },
                    { key: 'hasLandRecords' as const, label: 'Land Records (7/12)', icon: '🚜', desc: 'Khasra / Khatauni' },
                  ].map((doc) => (
                    <div
                      key={doc.key}
                      onClick={() => update(doc.key, !profile[doc.key])}
                      className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all duration-200 ${
                        profile[doc.key]
                          ? 'border-brand-500/60 bg-brand-600/15'
                          : 'border-slate-700 bg-slate-800/50 hover:border-slate-600'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="text-xl flex-shrink-0">{doc.icon}</span>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-white truncate">{doc.label}</p>
                          <p className="text-[11px] text-slate-400 truncate">{doc.desc}</p>
                        </div>
                      </div>
                      <div
                        className={`w-9 h-5 rounded-full transition-all duration-200 flex items-center px-0.5 flex-shrink-0 ${
                          profile[doc.key] ? 'bg-brand-600' : 'bg-slate-700'
                        }`}
                      >
                        <div
                          className={`w-4 h-4 rounded-full bg-white shadow transition-transform duration-200 ${
                            profile[doc.key] ? 'translate-x-4' : 'translate-x-0'
                          }`}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 p-3 bg-gov-saffron/10 border border-gov-saffron/20 rounded-xl">
                  <p className="text-xs text-gov-saffron">
                    💡 Missing any certificate? GovAI will guide you step-by-step on how to obtain it!
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-between mt-6 pt-4 border-t border-slate-700/50">
            <button
              onClick={() => setStep((s) => s - 1)}
              disabled={step === 1}
              className="flex items-center gap-2 btn-ghost disabled:opacity-30"
            >
              <FiArrowLeft size={14} /> Back
            </button>

            {step < 3 ? (
              <button
                onClick={() => setStep((s) => s + 1)}
                className="flex items-center gap-2 btn-primary"
              >
                Next <FiArrowRight size={14} />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={saving}
                className="flex items-center gap-2 btn-primary"
              >
                {saving ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <FiCheck size={14} /> Let&apos;s Go!
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        <p className="text-center text-xs text-slate-600 mt-4">
          Your data is only used to find relevant schemes
        </p>
      </div>
    </div>
  );
}
