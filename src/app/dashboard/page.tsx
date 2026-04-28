'use client';

import { useEffect } from 'react';
import { useUser } from '@clerk/nextjs';
import { useUIStore } from '@/store/ui';
import { Sidebar } from '@/components/sidebar/Sidebar';
import { ChatView } from '@/components/chat/ChatView';
import { SchemesView } from '@/components/schemes/SchemesView';
import { ShortlistView } from '@/components/schemes/ShortlistView';

export default function DashboardPage() {
  const { activeTab } = useUIStore();

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-950">
      <Sidebar />
      <main className="flex-1 overflow-hidden">
        {activeTab === 'chat' && <ChatView />}
        {activeTab === 'schemes' && <SchemesView />}
        {activeTab === 'shortlist' && <ShortlistView />}
      </main>
    </div>
  );
}
