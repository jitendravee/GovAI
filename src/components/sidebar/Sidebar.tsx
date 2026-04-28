'use client';

import { useEffect, useState } from 'react';
import { useUser, useClerk } from '@clerk/nextjs';
import { motion, AnimatePresence } from 'framer-motion';
import { useChatStore } from '@/store/chat';
import { useUIStore } from '@/store/ui';
import { useSchemesStore } from '@/store/schemes';
import { formatDate } from '@/lib/utils';
import {
  FiPlus, FiMessageSquare, FiTrash2, FiLogOut, FiMenu, FiX,
  FiSun, FiMoon, FiBookmark, FiGrid, FiChevronRight,
} from 'react-icons/fi';
import Image from 'next/image';

export function Sidebar() {
  const { user } = useUser();
  const { signOut } = useClerk();
  const { chats, selectedChatId, addChat, removeChat, selectChat, clearAll } = useChatStore();
  const { activeTab, setActiveTab, isSidebarOpen, toggleSidebar } = useUIStore();
  const { shortlistedIds } = useSchemesStore();
  const [darkMode, setDarkMode] = useState(true);

  const groupedChats = chats.reduce<Record<string, typeof chats>>((acc, chat) => {
    const label = formatDate(chat.createdAt);
    if (!acc[label]) acc[label] = [];
    acc[label].push(chat);
    return acc;
  }, {});

  const navItems = [
    { id: 'chat' as const, icon: FiMessageSquare, label: 'Chat', badge: null },
    { id: 'schemes' as const, icon: FiGrid, label: 'My Schemes', badge: null },
    { id: 'shortlist' as const, icon: FiBookmark, label: 'Shortlisted', badge: shortlistedIds.length || null },
  ];

  return (
    <>
      {/* Mobile toggle button */}
      <button
        onClick={toggleSidebar}
        className="fixed top-4 left-4 z-50 p-2 rounded-lg bg-slate-800 text-white lg:hidden"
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
        {/* Logo */}
        <div className="p-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg overflow-hidden flex items-center justify-center bg-brand-600">
              <span className="text-white text-sm font-bold font-display">G</span>
            </div>
            <div>
              <h1 className="font-display font-bold text-white text-base">GovAI</h1>
              <div className="tricolor-bar w-10 rounded-full mt-0.5" />
            </div>
          </div>
        </div>

        {/* Nav tabs */}
        <div className="p-3 border-b border-slate-800">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 mb-1 ${
                activeTab === item.id
                  ? 'bg-brand-600/20 text-brand-400 border border-brand-500/30'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <item.icon size={16} />
              <span>{item.label}</span>
              {item.badge !== null && (
                <span className="ml-auto bg-brand-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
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
              className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl border border-slate-700 text-slate-300 hover:text-white hover:border-slate-600 hover:bg-slate-800 transition-all text-sm font-medium"
            >
              <FiPlus size={16} />
              New Chat
            </button>
          </div>
        )}

        {/* Chat list */}
        {activeTab === 'chat' && (
          <div className="flex-1 overflow-y-auto p-3 space-y-4">
            {Object.entries(groupedChats).map(([date, dateChats]) => (
              <div key={date}>
                <p className="text-xs text-slate-600 font-medium uppercase tracking-wider px-2 mb-1">
                  {date}
                </p>
                <div className="space-y-0.5">
                  {dateChats.map((chat) => (
                    <div key={chat.id} className="group relative">
                      <button
                        onClick={() => selectChat(chat.id)}
                        className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm transition-all duration-200 text-left ${
                          selectedChatId === chat.id
                            ? 'bg-slate-800 text-white'
                            : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
                        }`}
                      >
                        <FiMessageSquare size={14} className="flex-shrink-0" />
                        <span className="truncate flex-1">{chat.role}</span>
                        {chat.schemeContext && (
                          <span className="text-xs text-brand-400 flex-shrink-0">🏛️</span>
                        )}
                      </button>
                      {selectedChatId === chat.id && (
                        <button
                          onClick={(e) => { e.stopPropagation(); removeChat(chat.id); }}
                          className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-400/10 opacity-0 group-hover:opacity-100 transition-all"
                        >
                          <FiTrash2 size={12} />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {chats.length === 0 && (
              <div className="text-center py-8">
                <FiMessageSquare size={24} className="text-slate-700 mx-auto mb-2" />
                <p className="text-slate-600 text-xs">No chats yet</p>
              </div>
            )}
          </div>
        )}

        {/* Empty state for schemes tabs */}
        {activeTab !== 'chat' && <div className="flex-1" />}

        {/* Footer */}
        <div className="p-3 border-t border-slate-800 space-y-1">
          {activeTab === 'chat' && (
            <button
              onClick={clearAll}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-slate-500 hover:text-red-400 hover:bg-red-400/10 transition-all"
            >
              <FiTrash2 size={14} />
              Clear all chats
            </button>
          )}

          {/* User card */}
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-slate-800/50">
            {user?.imageUrl ? (
              <Image
                src={user.imageUrl}
                alt={user.fullName || 'User'}
                width={32}
                height={32}
                className="rounded-full"
              />
            ) : (
              <div className="w-8 h-8 rounded-full bg-brand-600 flex items-center justify-center text-white text-xs font-semibold">
                {user?.firstName?.[0] || 'U'}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">{user?.fullName || 'User'}</p>
              <p className="text-xs text-slate-500 truncate">{user?.emailAddresses[0]?.emailAddress}</p>
            </div>
            <button
              onClick={() => signOut()}
              className="p-1.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-400/10 transition-all"
              title="Sign out"
            >
              <FiLogOut size={14} />
            </button>
          </div>
        </div>
      </motion.aside>
    </>
  );
}
