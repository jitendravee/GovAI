'use client';

import { useEffect } from 'react';
import { useUIStore } from '@/store/ui';
import { Sidebar } from '@/components/sidebar/Sidebar';
import { ChatView } from '@/components/chat/ChatView';
import { SchemesView } from '@/components/schemes/SchemesView';
import { ShortlistView } from '@/components/schemes/ShortlistView';
import { DocumentsView } from '@/components/documents/DocumentsView';
import { TestCasesView } from '@/components/testcases/TestCasesView';
import { ProfileModal } from '@/components/profile/ProfileModal';

export default function DashboardPage() {
  const { activeTab, setUserProfile } = useUIStore();

  useEffect(() => {
    try {
      const stored = localStorage.getItem('govai-profile');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && typeof parsed === 'object') {
          setUserProfile(parsed);
        }
      }
    } catch {
      // ignore localStorage read errors
    }
  }, [setUserProfile]);

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-950">
      <Sidebar />
      <main className="flex-1 overflow-hidden relative">
        {activeTab === 'chat' && <ChatView />}
        {activeTab === 'schemes' && <SchemesView />}
        {activeTab === 'documents' && <DocumentsView />}
        {activeTab === 'shortlist' && <ShortlistView />}
        {activeTab === 'testcases' && <TestCasesView />}
      </main>
      <ProfileModal />
    </div>
  );
}
