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
  FiBookmark, FiGrid, FiChevronDown,
} from 'react-icons/fi';
import { PiAshram } from 'react-icons/pi';
import Image from 'next/image';

export function Sidebar() {
  const { user } = useUser();
  const { signOut } = useClerk();
  const { chats, selectedChatId, addChat, removeChat, selectChat, clearAll } = useChatStore();
  const { activeTab, setActiveTab, isSidebarOpen, toggleSidebar } = useUIStore();
  const { shortlistedIds } = useSchemesStore();
  const [chatGroupOpen, setChatGroupOpen] = useState(true);

  const groupedChats = chats.reduce<Record<string, typeof chats>>((acc, chat) => {
    const label = formatDate(chat.createdAt);
    if (!acc[label]) acc[label] = [];
    acc[label].push(chat);
    return acc;
  }, {});

  const navItems = [
    { id: 'chat' as const, icon: FiMessageSquare, label: 'Assistant' },
    { id: 'schemes' as const, icon: FiGrid, label: 'My Schemes' },
    { id: 'shortlist' as const, icon: FiBookmark, label: 'Saved', badge: shortlistedIds.length || null },
  ];

  return (
    <>
      <button
        onClick={toggleSidebar}
        className="fixed top-4 left-4 z-50 p-2 rounded-xl lg:hidden"
        style={{ background: 'var(--surface-3)', color: 'var(--text-primary)' }}
      >
        {isSidebarOpen ? <FiX size={18} /> : <FiMenu size={18} />}
      </button>

      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={toggleSidebar}
            className="fixed inset-0 z-30 lg:hidden"
            style={{ background: 'rgba(5,7,15,0.7)', backdropFilter: 'blur(4px)' }}
          />
        )}
      </AnimatePresence>

      <motion.aside
        initial={false}
        animate={{ x: isSidebarOpen ? 0 : '-100%' }}
        transition={{ type: 'spring', stiffness: 320, damping: 32 }}
        className="fixed lg:relative lg:translate-x-0 left-0 top-0 h-full flex flex-col z-40 sidebar"
        style={{ width: 'var(--sidebar-width)' }}
      >
        {/* Logo */}
        <div className="px-4 pt-5 pb-4" style={{ borderBottom: '1px solid var(--border)' }}>
          <div className="flex items-center gap-3">
            <div className="relative flex-shrink-0">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-bold text-base"
                style={{ background: 'linear-gradient(135deg, var(--saffron), #FF4500)' }}>
                G
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2"
                style={{ background: 'var(--green)', borderColor: 'var(--surface)' }} />
            </div>
            <div>
              <h1 className="font-bold text-base tracking-tight" style={{ color: 'var(--text-primary)', fontFamily: "'DM Serif Display', serif" }}>
                GovAI
              </h1>
              <div className="tricolor-bar w-12 rounded-full mt-0.5" />
            </div>
            <div className="ml-auto">
              <span className="text-xs px-2 py-0.5 rounded-full font-medium"
                style={{ background: 'var(--green-dim)', color: 'var(--green)', border: '1px solid rgba(0,165,80,0.2)' }}>
                Beta
              </span>
            </div>
          </div>
        </div>

        {/* Nav */}
        <div className="px-3 pt-4 pb-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`nav-item mb-1 ${activeTab === item.id ? 'active' : ''}`}
            >
              <item.icon size={16} />
              <span className="font-medium">{item.label}</span>
              {item.badge !== null && item.badge !== undefined && (
                <span className="ml-auto badge">{item.badge}</span>
              )}
            </button>
          ))}
        </div>

        {/* New Chat + History */}
        {activeTab === 'chat' && (
          <>
            <div className="px-3 pb-3">
              <button
                onClick={() => addChat()}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all duration-200"
                style={{ border: '1px dashed var(--border-hover)', color: 'var(--text-secondary)' }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,107,0,0.4)';
                  (e.currentTarget as HTMLElement).style.color = 'var(--saffron-light)';
                  (e.currentTarget as HTMLElement).style.background = 'var(--saffron-dim)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-hover)';
                  (e.currentTarget as HTMLElement).style.color = 'var(--text-secondary)';
                  (e.currentTarget as HTMLElement).style.background = 'transparent';
                }}
              >
                <FiPlus size={15} /> New conversation
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-3 pb-3">
              {Object.entries(groupedChats).map(([date, dateChats]) => (
                <div key={date} className="mb-3">
                  <p className="text-xs font-semibold uppercase tracking-wider px-2 mb-1.5"
                    style={{ color: 'var(--text-muted)' }}>
                    {date}
                  </p>
                  <div className="space-y-0.5">
                    {dateChats.map((chat) => (
                      <div key={chat.id} className="group relative">
                        <button
                          onClick={() => selectChat(chat.id)}
                          className={`chat-item ${selectedChatId === chat.id ? 'active' : ''} pr-8`}
                        >
                          <FiMessageSquare size={13} className="flex-shrink-0 opacity-60" />
                          <span className="truncate flex-1">{chat.role}</span>
                          {chat.schemeContext && (
                            <span className="flex-shrink-0 text-xs" style={{ color: 'var(--saffron)' }}>★</span>
                          )}
                        </button>
                        <button
                          onClick={(e) => { e.stopPropagation(); removeChat(chat.id); }}
                          className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-150"
                          style={{ color: 'var(--text-muted)' }}
                          onMouseEnter={e => {
                            (e.currentTarget as HTMLElement).style.color = '#ef4444';
                            (e.currentTarget as HTMLElement).style.background = 'rgba(239,68,68,0.1)';
                          }}
                          onMouseLeave={e => {
                            (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)';
                            (e.currentTarget as HTMLElement).style.background = 'transparent';
                          }}
                        >
                          <FiTrash2 size={11} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}

              {chats.length === 0 && (
                <div className="text-center py-10">
                  <div className="w-10 h-10 rounded-xl mx-auto mb-3 flex items-center justify-center"
                    style={{ background: 'var(--surface-2)' }}>
                    <FiMessageSquare size={18} style={{ color: 'var(--text-muted)' }} />
                  </div>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>No conversations yet</p>
                  <p className="text-xs mt-1" style={{ color: 'var(--text-muted)', opacity: 0.6 }}>Start by asking a question</p>
                </div>
              )}
            </div>
          </>
        )}

        {activeTab !== 'chat' && <div className="flex-1" />}

        {/* Footer */}
        <div className="p-3" style={{ borderTop: '1px solid var(--border)' }}>
          {activeTab === 'chat' && chats.length > 0 && (
            <button
              onClick={clearAll}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs mb-2 transition-all duration-150"
              style={{ color: 'var(--text-muted)' }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.color = '#ef4444';
                (e.currentTarget as HTMLElement).style.background = 'rgba(239,68,68,0.08)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)';
                (e.currentTarget as HTMLElement).style.background = 'transparent';
              }}
            >
              <FiTrash2 size={12} /> Clear all conversations
            </button>
          )}

          {/* User card */}
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl"
            style={{ background: 'var(--surface-2)' }}>
            {user?.imageUrl ? (
              <Image src={user.imageUrl} alt={user.fullName || 'User'} width={32} height={32}
                className="rounded-full flex-shrink-0" style={{ border: '2px solid var(--border-hover)' }} />
            ) : (
              <div className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-white text-xs font-bold"
                style={{ background: 'linear-gradient(135deg, var(--saffron), #FF4500)' }}>
                {user?.firstName?.[0] || 'U'}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate" style={{ color: 'var(--text-primary)' }}>
                {user?.fullName || 'User'}
              </p>
              <p className="text-xs truncate" style={{ color: 'var(--text-muted)' }}>
                {user?.emailAddresses[0]?.emailAddress}
              </p>
            </div>
            <button
              onClick={() => signOut()}
              className="p-1.5 rounded-lg transition-all flex-shrink-0"
              style={{ color: 'var(--text-muted)' }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.color = '#ef4444';
                (e.currentTarget as HTMLElement).style.background = 'rgba(239,68,68,0.1)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.color = 'var(--text-muted)';
                (e.currentTarget as HTMLElement).style.background = 'transparent';
              }}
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
