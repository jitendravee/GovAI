'use client';

import { useUser, useClerk } from '@clerk/nextjs';
import { motion, AnimatePresence } from 'framer-motion';
import { useChatStore } from '@/store/chat';
import { useUIStore } from '@/store/ui';
import { useSchemesStore } from '@/store/schemes';
import { AI_MODELS, DOCUMENT_GUIDES, TEST_CASE_SCENARIOS } from '@/lib/gov-data';
import { formatDate } from '@/lib/utils';
import {
  FiPlus,
  FiMessageSquare,
  FiTrash2,
  FiLogOut,
  FiMenu,
  FiX,
  FiBookmark,
  FiGrid,
  FiFileText,
  FiActivity,
  FiSliders,
  FiCpu,
} from 'react-icons/fi';
import Image from 'next/image';

export function Sidebar() {
  const { user } = useUser();
  const { signOut } = useClerk();
  const { chats, selectedChatId, addChat, removeChat, selectChat, clearAll } = useChatStore();
  const {
    activeTab,
    setActiveTab,
    isSidebarOpen,
    toggleSidebar,
    userProfile,
    selectedModel,
    setProfileModalOpen,
  } = useUIStore();
  const { shortlistedIds } = useSchemesStore();

  const groupedChats = chats.reduce<Record<string, typeof chats>>((acc, chat) => {
    const label = formatDate(chat.createdAt);
    if (!acc[label]) acc[label] = [];
    acc[label].push(chat);
    return acc;
  }, {});

  const navItems = [
    { id: 'chat' as const, icon: FiMessageSquare, label: 'AI Scheme Chat', badge: null },
    { id: 'schemes' as const, icon: FiGrid, label: 'My Schemes', badge: null },
    { id: 'documents' as const, icon: FiFileText, label: 'Document Guides', badge: DOCUMENT_GUIDES.length },
    { id: 'shortlist' as const, icon: FiBookmark, label: 'Shortlisted', badge: shortlistedIds.length || null },
    { id: 'testcases' as const, icon: FiActivity, label: 'Test Cases', badge: TEST_CASE_SCENARIOS.length },
  ];

  const activeModelObj = AI_MODELS.find((m) => m.id === selectedModel) || AI_MODELS[0];

  const walletReadyCount = [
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
    <>
      {/* Mobile toggle button */}
      <button
        onClick={toggleSidebar}
        className="fixed top-3.5 left-3.5 z-50 p-2 rounded-xl bg-slate-800 border border-slate-700 text-white lg:hidden shadow-lg"
      >
        {isSidebarOpen ? <FiX size={18} /> : <FiMenu size={18} />}
      </button>

      {/* Overlay on mobile */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleSidebar}
            className="fixed inset-0 bg-black/60 z-30 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ x: isSidebarOpen ? 0 : '-100%' }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="fixed lg:relative lg:translate-x-0 left-0 top-0 h-full w-72 bg-slate-900 border-r border-slate-800 flex flex-col z-40"
      >
        {/* Top Tricolor Accent */}
        <div className="tricolor-bar w-full" />

        {/* Logo */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl overflow-hidden flex items-center justify-center bg-gradient-to-br from-brand-500 to-brand-700 shadow-lg shadow-brand-600/30">
              <span className="text-white text-base font-bold font-display">🏛️</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-display font-bold text-white text-base tracking-tight">GovAI</h1>
                <span className="text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded bg-gov-saffron/15 text-gov-saffron border border-gov-saffron/30">
                  Bharat 2.0
                </span>
              </div>
              <p className="text-[11px] text-slate-400">Schemes & Document Assistant</p>
            </div>
          </div>
        </div>

        {/* Nav tabs */}
        <div className="p-3 border-b border-slate-800 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
                activeTab === item.id
                  ? 'bg-brand-600/20 text-brand-400 border border-brand-500/30 shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/70 border border-transparent'
              }`}
            >
              <item.icon size={15} />
              <span>{item.label}</span>
              {item.badge !== null && (
                <span
                  className={`ml-auto text-[11px] rounded-full px-2 py-0.5 font-semibold ${
                    activeTab === item.id
                      ? 'bg-brand-600 text-white'
                      : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* New chat button */}
        {activeTab === 'chat' && (
          <div className="p-3 border-b border-slate-800">
            <button
              onClick={() => addChat()}
              className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white transition-all text-xs font-semibold shadow-md shadow-brand-600/20"
            >
              <FiPlus size={15} />
              New Citizen Inquiry
            </button>
          </div>
        )}

        {/* Chat list */}
        {activeTab === 'chat' ? (
          <div className="flex-1 overflow-y-auto p-3 space-y-4">
            {Object.entries(groupedChats).map(([date, dateChats]) => (
              <div key={date}>
                <p className="text-[11px] text-slate-500 font-semibold uppercase tracking-wider px-2 mb-1.5">
                  {date}
                </p>
                <div className="space-y-1">
                  {dateChats.map((chat) => (
                    <div key={chat.id} className="group relative">
                      <button
                        onClick={() => selectChat(chat.id)}
                        className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs transition-all duration-200 text-left ${
                          selectedChatId === chat.id
                            ? 'bg-slate-800 text-white font-medium border border-slate-700'
                            : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                        }`}
                      >
                        <FiMessageSquare size={13} className="flex-shrink-0 text-brand-400" />
                        <span className="truncate flex-1 pr-5">{chat.role}</span>
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          removeChat(chat.id);
                        }}
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-400/10 opacity-0 group-hover:opacity-100 transition-all"
                        title="Delete chat"
                      >
                        <FiTrash2 size={12} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {chats.length === 0 && (
              <div className="text-center py-8 px-3">
                <FiMessageSquare size={22} className="text-slate-700 mx-auto mb-2" />
                <p className="text-slate-500 text-xs">No active conversations</p>
                <p className="text-slate-600 text-[11px] mt-1">
                  Pick a prompt or run a Test Case to begin
                </p>
              </div>
            )}
          </div>
        ) : (
          <div className="flex-1 p-3 overflow-y-auto">
            <div className="bg-slate-800/40 border border-slate-800 rounded-xl p-3.5 space-y-2">
              <p className="text-xs font-semibold text-white">💡 Oriented Assistant Tip</p>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Keep your <strong className="text-slate-200">Citizen Profile & Document Wallet</strong> updated so GovAI can automatically calculate your scheme match score and flag missing certificates.
              </p>
            </div>
          </div>
        )}

        {/* Citizen Profile & AI Engine Quick Card */}
        <div className="p-3 border-t border-slate-800 space-y-2 bg-slate-950/40">
          <button
            onClick={() => setProfileModalOpen(true)}
            className="w-full text-left p-2.5 rounded-xl bg-slate-800/70 hover:bg-slate-800 border border-slate-700/70 hover:border-brand-500/40 transition-all group"
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-[11px] font-semibold text-brand-400 flex items-center gap-1">
                <FiSliders size={11} /> Citizen Profile & Wallet
              </span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 font-medium">
                {walletReadyCount}/8 Docs
              </span>
            </div>
            <p className="text-xs text-white font-medium truncate capitalize">
              {userProfile.occupation || 'Citizen'} • {userProfile.category?.toUpperCase() || 'General'} •{' '}
              {userProfile.state || 'India'}
            </p>
            <div className="flex items-center gap-1.5 mt-1 text-[11px] text-slate-400">
              <FiCpu size={11} className="text-gov-saffron" />
              <span className="truncate">{activeModelObj.name}</span>
            </div>
          </button>

          {activeTab === 'chat' && chats.length > 0 && (
            <button
              onClick={clearAll}
              className="w-full flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-slate-500 hover:text-red-400 hover:bg-red-400/10 transition-all"
            >
              <FiTrash2 size={12} />
              Clear chat history
            </button>
          )}

          {/* User card */}
          <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-slate-800/40 border border-slate-800">
            {user?.imageUrl ? (
              <Image
                src={user.imageUrl}
                alt={user.fullName || 'User'}
                width={28}
                height={28}
                className="rounded-full"
              />
            ) : (
              <div className="w-7 h-7 rounded-full bg-brand-600 flex items-center justify-center text-white text-xs font-semibold">
                {user?.firstName?.[0] || 'C'}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-white truncate">
                {user?.fullName || 'Citizen User'}
              </p>
              <p className="text-[11px] text-slate-500 truncate">
                {user?.emailAddresses?.[0]?.emailAddress || 'Verified Session'}
              </p>
            </div>
            <button
              onClick={() => signOut()}
              className="p-1.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-400/10 transition-all"
              title="Sign out"
            >
              <FiLogOut size={13} />
            </button>
          </div>
        </div>
      </motion.aside>
    </>
  );
}
