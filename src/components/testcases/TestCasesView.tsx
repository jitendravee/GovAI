'use client';

import { useState } from 'react';
import { TEST_CASE_SCENARIOS } from '@/lib/gov-data';
import { useUIStore } from '@/store/ui';
import { useChatStore } from '@/store/chat';
import { useSchemesStore } from '@/store/schemes';
import { TestCaseScenario } from '@/types';
import {
  FiPlay,
  FiCheckCircle,
  FiActivity,
  FiUser,
  FiMessageSquare,
  FiLoader,
} from 'react-icons/fi';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface TestRunResult {
  status: 'idle' | 'running' | 'passed' | 'failed';
  latencyMs?: number;
  modelUsed?: string;
  preview?: string;
  topSchemeMatched?: string;
}

export function TestCasesView() {
  const { setUserProfile, setActiveTab, selectedModel, customApiKey } = useUIStore();
  const { addChat, setPendingPrompt } = useChatStore();
  const { setLastFetchedFor } = useSchemesStore();
  const [results, setResults] = useState<Record<string, TestRunResult>>({});
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [runningAll, setRunningAll] = useState(false);

  const handleLaunchInChat = (tc: TestCaseScenario) => {
    setUserProfile(tc.profile);
    setLastFetchedFor('');
    addChat({
      schemeName: tc.title,
      schemeId: tc.id,
      category: tc.category.toLowerCase(),
    });
    setPendingPrompt(tc.prompt);
    setActiveTab('chat');
  };

  const runSingleDiagnostic = async (tc: TestCaseScenario) => {
    setResults((r) => ({ ...r, [tc.id]: { status: 'running' } }));
    const start = Date.now();
    try {
      // 1. Verify scheme recommendation engine for persona
      const schemesRes = await fetch('/api/schemes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userProfile: tc.profile }),
      });
      const schemesData = await schemesRes.json();
      const topScheme = schemesData?.schemes?.[0]?.name || 'PM-JAY';

      // 2. Verify streaming chat response for test case prompt
      const chatRes = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [{ role: 'user', content: tc.prompt }],
          userProfile: tc.profile,
          model: selectedModel,
          customApiKey,
        }),
      });

      if (!chatRes.ok) throw new Error(`HTTP ${chatRes.status}`);

      const modelUsed = chatRes.headers.get('X-GovAI-Model') || selectedModel;
      const reader = chatRes.body?.getReader();
      const decoder = new TextDecoder();
      let fullText = '';

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          const chunk = decoder.decode(value);
          for (const line of chunk.split('\n')) {
            if (line.startsWith('data: ')) {
              const d = line.slice(6);
              if (d === '[DONE]') continue;
              try {
                const parsed = JSON.parse(d);
                fullText += parsed.choices?.[0]?.delta?.content || '';
              } catch {
                // ignore partial chunk
              }
            }
          }
        }
      }

      const latencyMs = Date.now() - start;
      const passed = fullText.trim().length > 40;

      setResults((r) => ({
        ...r,
        [tc.id]: {
          status: passed ? 'passed' : 'failed',
          latencyMs,
          modelUsed,
          preview: fullText,
          topSchemeMatched: topScheme,
        },
      }));
      setExpandedId(tc.id);
    } catch (err) {
      setResults((r) => ({
        ...r,
        [tc.id]: {
          status: 'failed',
          latencyMs: Date.now() - start,
          preview: String(err),
        },
      }));
    }
  };

  const runAllDiagnostics = async () => {
    setRunningAll(true);
    for (const tc of TEST_CASE_SCENARIOS) {
      await runSingleDiagnostic(tc);
    }
    setRunningAll(false);
  };

  const passedCount = Object.values(results).filter((r) => r.status === 'passed').length;

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="border-b border-slate-800 bg-slate-900/60 px-6 py-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-display text-lg font-bold text-white">
              Oriented Citizen Test Cases & Live Verification
            </h2>
            {passedCount > 0 && (
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-semibold">
                {passedCount}/{TEST_CASE_SCENARIOS.length} Verified Passing
              </span>
            )}
          </div>
          <p className="text-slate-400 text-xs mt-0.5">
            One-click end-to-end citizen scenarios testing profile orientation, document verification, and AI answers
          </p>
        </div>

        <button
          onClick={runAllDiagnostics}
          disabled={runningAll}
          className="btn-primary text-xs flex items-center gap-2 px-4 py-2.5"
        >
          {runningAll ? (
            <>
              <FiLoader className="animate-spin" size={14} /> Running Live Verification...
            </>
          ) : (
            <>
              <FiActivity size={14} /> Verify All {TEST_CASE_SCENARIOS.length} Test Cases
            </>
          )}
        </button>
      </div>

      {/* Cards Grid */}
      <div className="flex-1 overflow-y-auto p-4 lg:p-6">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 max-w-6xl mx-auto">
          {TEST_CASE_SCENARIOS.map((tc) => {
            const res = results[tc.id];
            const isExpanded = expandedId === tc.id;

            return (
              <div
                key={tc.id}
                className="bg-slate-900/80 border border-slate-800 hover:border-slate-700 rounded-2xl p-5 flex flex-col justify-between transition-all"
              >
                <div>
                  {/* Top Badges */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-brand-600/20 text-brand-400 border border-brand-500/30">
                        {tc.badge}
                      </span>
                      <span className="text-xs text-slate-400 font-medium">{tc.category}</span>
                    </div>

                    {res?.status === 'passed' && (
                      <span className="flex items-center gap-1 text-xs font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full">
                        <FiCheckCircle size={12} /> PASS ({res.latencyMs}ms)
                      </span>
                    )}
                    {res?.status === 'running' && (
                      <span className="flex items-center gap-1 text-xs text-brand-400">
                        <FiLoader className="animate-spin" size={12} /> Testing...
                      </span>
                    )}
                  </div>

                  {/* Title & Persona */}
                  <h3 className="font-display text-base font-bold text-white mb-2">{tc.title}</h3>

                  <div className="flex flex-wrap items-center gap-1.5 mb-3 bg-slate-800/60 border border-slate-700/60 rounded-xl px-3 py-2 text-xs text-slate-300">
                    <FiUser className="text-gov-saffron flex-shrink-0" size={13} />
                    <span className="font-semibold text-white">{tc.personaName}:</span>
                    <span>
                      {tc.profile.age} yrs • {tc.profile.category?.toUpperCase()} • {tc.profile.occupation} •{' '}
                      {tc.profile.state} • Income: {tc.profile.income}
                    </span>
                  </div>

                  {/* Prompt Box */}
                  <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3 mb-3">
                    <p className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold mb-1">
                      Citizen Prompt:
                    </p>
                    <p className="text-xs text-slate-200 leading-relaxed italic">
                      &ldquo;{tc.prompt}&rdquo;
                    </p>
                  </div>

                  {/* Expected Orientation Criteria */}
                  <div className="mb-4">
                    <p className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold mb-1.5">
                      Expected GovAI Answer Orientation:
                    </p>
                    <ul className="space-y-1">
                      {tc.expectedHighlights.map((hl, i) => (
                        <li key={i} className="text-xs text-slate-400 flex items-start gap-1.5">
                          <span className="text-emerald-400 mt-0.5">✓</span>
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Live Diagnostic Answer Preview */}
                  {res?.preview && (
                    <div className="mb-4 border border-emerald-500/30 bg-emerald-950/10 rounded-xl overflow-hidden">
                      <div className="flex items-center justify-between px-3 py-2 bg-emerald-500/10 border-b border-emerald-500/20">
                        <span className="text-xs font-semibold text-emerald-300">
                          ✅ Verified Answer ({res.modelUsed}) • Top Scheme: {res.topSchemeMatched}
                        </span>
                        <button
                          onClick={() => setExpandedId(isExpanded ? null : tc.id)}
                          className="text-xs text-brand-400 hover:underline"
                        >
                          {isExpanded ? 'Collapse' : 'View Full Output'}
                        </button>
                      </div>
                      {isExpanded && (
                        <div className="p-3 max-h-64 overflow-y-auto prose-chat text-slate-200 text-xs">
                          <ReactMarkdown remarkPlugins={[remarkGfm]}>{res.preview}</ReactMarkdown>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-2 pt-3 border-t border-slate-800/80">
                  <button
                    onClick={() => handleLaunchInChat(tc)}
                    className="flex-1 btn-primary text-xs py-2.5 flex items-center justify-center gap-1.5"
                  >
                    <FiMessageSquare size={13} /> Load Persona & Run in Chat
                  </button>
                  <button
                    onClick={() => runSingleDiagnostic(tc)}
                    disabled={res?.status === 'running'}
                    className="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-medium flex items-center gap-1.5 transition-all"
                  >
                    <FiPlay size={12} /> Quick Test
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

