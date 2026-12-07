import React, { useState, useMemo, useEffect } from 'react';
import { LottieMentorBot } from './LottieMentorBot';
import { PROBLEMS } from '../data/problems';
import { TOPICS } from '../data/topics';
import { SUGGESTED_QUESTIONS, getZeroCreditResponse } from '../services/socraticService';
import {
  X,
  Search,
  ArrowRight,
  Compass,
  Key,
  ShieldCheck,
  BrainCircuit,
  Sparkles,
  HelpCircle,
  Lightbulb
} from 'lucide-react';

export const FloatingMentorBot = ({ onOpenProblemHints, activeProblem = null }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [hasDismissedTooltip, setHasDismissedTooltip] = useState(false);

  // Default to activeProblem or first topic ('arrays')
  const initialTopic = activeProblem ? activeProblem.topicId : TOPICS[0]?.id || 'arrays';
  const initialProblems = PROBLEMS.filter((p) => p.topicId === initialTopic);
  const initialProblemId = activeProblem ? activeProblem.id : initialProblems[0]?.id || PROBLEMS[0]?.id || '26';

  const [selectedTopicId, setSelectedTopicId] = useState(initialTopic);
  const [selectedProblemId, setSelectedProblemId] = useState(initialProblemId);
  const [quickQuestionReply, setQuickQuestionReply] = useState(null);
  const [activeQuestionLabel, setActiveQuestionLabel] = useState(null);

  // Sync active problem if passed or changed from parent
  useEffect(() => {
    if (activeProblem) {
      setSelectedProblemId(activeProblem.id);
      setSelectedTopicId(activeProblem.topicId);
      setQuickQuestionReply(null);
      setActiveQuestionLabel(null);
    }
  }, [activeProblem]);

  // Problems for the currently chosen topic
  const topicProblems = useMemo(() => {
    const list = PROBLEMS.filter((p) => p.topicId === selectedTopicId);
    return list.length > 0 ? list : PROBLEMS;
  }, [selectedTopicId]);

  // Guaranteed synchronization between topic, problem dropdown, and displayed problem card
  const currentProblem = useMemo(() => {
    const found = topicProblems.find((p) => p.id === selectedProblemId);
    if (found) return found;
    return topicProblems[0] || PROBLEMS[0];
  }, [topicProblems, selectedProblemId]);

  const handleQuickQuestion = (q) => {
    setActiveQuestionLabel(q.label);
    const cachedResponse = getZeroCreditResponse(currentProblem, q.query);
    if (cachedResponse) {
      setQuickQuestionReply(cachedResponse.reply);
    } else {
      setQuickQuestionReply(
        `For **${currentProblem.title}**, consider the core constraints first. Try identifying whether a Hash Map, Two Pointers, or Frequency Counting can eliminate redundant passes!`
      );
    }
  };

  const handleOpenFullDrawer = () => {
    if (onOpenProblemHints) {
      onOpenProblemHints(currentProblem);
      setIsOpen(false);
    }
  };

  return (
    <>
      {/* Floating Trigger Button (Bottom-Right with Standalone Lottie Animated Robot) */}
      <div
        className="fixed bottom-20 sm:bottom-4 right-1.5 sm:right-4 z-40 flex flex-col items-end pointer-events-none max-w-[calc(100vw-16px)] bg-transparent"
        style={{ background: 'transparent' }}
      >
        {/* Welcome Tooltip (Clickable to open Mentor Bot) */}
        {!isOpen && !hasDismissedTooltip && (
          <div
            role="button"
            tabIndex={0}
            onClick={() => {
              setIsOpen(true);
              setHasDismissedTooltip(true);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setIsOpen(true);
                setHasDismissedTooltip(true);
              }
            }}
            className="mb-1 mr-2 animate-bounce-subtle bg-white dark:bg-[#1C1D22] text-black dark:text-white border-2 border-black dark:border-zinc-700 rounded-2xl px-2.5 sm:px-3.5 py-1 sm:py-1.5 shadow-[0_3px_0_0_#18181B] dark:shadow-[0_3px_0_0_#3F3F46] hover:translate-y-[-1px] active:translate-y-[1px] transition-all cursor-pointer text-[11px] sm:text-xs font-black flex items-center gap-1.5 max-w-[210px] sm:max-w-[260px] pointer-events-auto"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
            <span className="truncate">Need a hint? Click me!</span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setHasDismissedTooltip(true);
              }}
              className="text-slate-400 hover:text-black dark:hover:text-white text-xs ml-1 cursor-pointer p-0.5 bg-transparent border-none"
              aria-label="Dismiss tooltip"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        )}

        <button
          onClick={() => {
            setIsOpen(!isOpen);
            setHasDismissedTooltip(true);
          }}
          className="relative group transition-transform duration-300 hover:scale-108 active:scale-95 cursor-pointer flex items-center justify-center p-0 border-0 bg-transparent shadow-none outline-none focus:outline-none pointer-events-auto appearance-none"
          style={{ background: 'transparent', boxShadow: 'none' }}
          title="Open DSA Mentor AI Bot"
          aria-label="Open DSA Mentor AI Bot"
        >
          {/* Animated Standalone Lottie Robot */}
          <LottieMentorBot
            className="w-24 sm:w-44 md:w-52 bg-transparent"
            showGlow={false}
          />
          <span className="sr-only">DSA Mentor Bot</span>
        </button>
      </div>

      {/* Expanded Quick Mentor Dialog Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-end sm:justify-center p-2 sm:p-6 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div
            className="w-full sm:max-w-xl max-h-[88vh] sm:max-h-[82vh] bg-[#FAF6EE] dark:bg-[#121316] text-[#18181B] dark:text-[#F4F4F5] border-3 border-black dark:border-zinc-700 rounded-3xl shadow-[0_8px_0_0_#18181B] dark:shadow-[0_8px_0_0_#3F3F46] flex flex-col overflow-hidden relative"
            role="dialog"
            aria-modal="true"
          >
            {/* Header: Clean Neo-Brutalist styling consistent with the website with animated Lottie Robot */}
            <div className="p-4 sm:p-5 bg-[#FAF6EE] dark:bg-[#18191E] text-[#18181B] dark:text-[#F4F4F5] border-b-2 border-black dark:border-zinc-700 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-10 flex items-center justify-center shrink-0">
                  <LottieMentorBot size={44} showGlow={false} />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="font-black text-sm sm:text-base tracking-tight text-black dark:text-white">
                      DSA Mentor Bot
                    </h2>
                    <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-[#A7F3D0] text-black border-2 border-black shadow-[0_1.5px_0_0_#18181B]">
                      Socratic Guide
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-zinc-400 font-medium">
                    Targeted pattern breakdowns, complexity checks & edge cases
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-xl border-2 border-black bg-white dark:bg-zinc-800 text-black dark:text-white shadow-[0_2.5px_0_0_#18181B] hover:translate-y-[-1px] active:translate-y-[1px] transition-all cursor-pointer"
                title="Close"
                aria-label="Close mentor modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 text-xs sm:text-sm">
              {/* Problem Selector Bar */}
              <div className="p-3.5 rounded-2xl bg-white dark:bg-[#1C1D22] border-2 border-black dark:border-zinc-700 shadow-[0_2.5px_0_0_#18181B] space-y-2.5">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className="font-black text-xs uppercase tracking-wider text-slate-700 dark:text-zinc-300 flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5 text-black dark:text-amber-400" /> Currently Inspecting:
                  </span>
                  <div className="flex items-center gap-2 flex-wrap">
                    <select
                      value={selectedTopicId}
                      onChange={(e) => {
                        const newT = e.target.value;
                        setSelectedTopicId(newT);
                        const firstProb = PROBLEMS.find((p) => p.topicId === newT);
                        if (firstProb) setSelectedProblemId(firstProb.id);
                        setQuickQuestionReply(null);
                        setActiveQuestionLabel(null);
                      }}
                      className="text-xs font-bold px-2.5 py-1.5 rounded-xl border-2 border-black bg-[#FAF6EE] dark:bg-zinc-800 text-black dark:text-white cursor-pointer shadow-[0_1.5px_0_0_#18181B]"
                    >
                      {TOPICS.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.name}
                        </option>
                      ))}
                    </select>

                    <select
                      value={currentProblem.id}
                      onChange={(e) => {
                        setSelectedProblemId(e.target.value);
                        setQuickQuestionReply(null);
                        setActiveQuestionLabel(null);
                      }}
                      className="text-xs font-bold px-2.5 py-1.5 rounded-xl border-2 border-black bg-[#FFDE59] text-black cursor-pointer max-w-[170px] sm:max-w-[220px] truncate shadow-[0_1.5px_0_0_#18181B]"
                    >
                      {topicProblems.map((p) => (
                        <option key={p.id} value={p.id}>
                          #{p.lcNumber} {p.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-black/10 dark:border-white/10 flex-wrap gap-2">
                  <div>
                    <h3 className="font-black text-sm text-black dark:text-white">
                      #{currentProblem.lcNumber} {currentProblem.title}
                    </h3>
                    <span className="text-[11px] text-slate-600 dark:text-zinc-400 font-medium">
                      Tier {currentProblem.tier} • {currentProblem.difficulty} • {currentProblem.pattern}
                    </span>
                  </div>

                  <button
                    onClick={handleOpenFullDrawer}
                    className="neo-btn bg-[#A7F3D0] hover:bg-[#86efac] text-black px-3 py-1.5 text-xs font-black cursor-pointer flex items-center gap-1.5 shrink-0 border-2 border-black shadow-[0_2px_0_0_#18181B]"
                  >
                    <span>Open 4-Stage Hints</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Quick Intuition Prompts */}
              <div className="space-y-2">
                <span className="text-[11px] font-black uppercase tracking-wider text-slate-700 dark:text-zinc-300 flex items-center gap-1.5">
                  <HelpCircle className="w-3.5 h-3.5 text-slate-600 dark:text-zinc-400" /> Socratic Prompt Chips:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {SUGGESTED_QUESTIONS.map((q) => (
                    <button
                      key={q.id}
                      onClick={() => handleQuickQuestion(q)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-black border-2 border-black transition-all cursor-pointer ${
                        activeQuestionLabel === q.label
                          ? 'bg-[#FFDE59] text-black shadow-[0_1px_0_0_#18181B] translate-y-[1.5px]'
                          : 'bg-white dark:bg-zinc-800 text-slate-800 dark:text-zinc-200 hover:bg-[#FAF6EE] shadow-[0_2.5px_0_0_#18181B] hover:translate-y-[-1px] active:translate-y-[1.5px]'
                      }`}
                    >
                      {q.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Guidance Output Card with Animated Lottie Robot */}
              {quickQuestionReply ? (
                <div className="p-4 rounded-2xl bg-white dark:bg-[#1C1D22] border-2 border-black dark:border-zinc-700 shadow-[0_2.5px_0_0_#18181B] space-y-3 animate-fade-in">
                  <div className="flex items-center justify-between border-b-2 border-black/10 dark:border-white/10 pb-2">
                    <span className="font-black text-xs uppercase tracking-wider text-black dark:text-white flex items-center gap-1.5">
                      <Key className="w-3.5 h-3.5 text-amber-500" /> {activeQuestionLabel || 'Mentor Response'}:
                    </span>
                    <span className="font-mono text-[10px] text-emerald-600 dark:text-emerald-400 font-bold px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950 border border-emerald-500/20">
                      Active Hint
                    </span>
                  </div>

                  <div className="text-xs sm:text-sm leading-relaxed text-slate-800 dark:text-zinc-200 whitespace-pre-wrap font-sans">
                    {quickQuestionReply}
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button
                      onClick={handleOpenFullDrawer}
                      className="neo-btn bg-[#C4B5FD] text-black px-3.5 py-1.5 text-xs font-black cursor-pointer flex items-center gap-1.5 border-2 border-black shadow-[0_2px_0_0_#18181B]"
                    >
                      <span>Open in 4-Stage Hint Ladder</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-2xl bg-white dark:bg-[#1C1D22] border-2 border-black dark:border-zinc-700 shadow-[0_3px_0_0_#18181B] flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
                  <div className="shrink-0 flex items-center justify-center p-1">
                    <LottieMentorBot size={120} showGlow={false} badgeText="DSA Mentor" />
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-center sm:justify-start gap-2">
                      <h4 className="font-black text-sm sm:text-base text-black dark:text-white">
                        Socratic Intuition Coach
                      </h4>
                      <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-[#FFDE59] text-black border border-black shadow-[0_1px_0_0_#18181B]">
                        Interactive Guide
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-zinc-300 font-medium leading-relaxed">
                      Select any prompt above to explore step-by-step intuition, complexity bounds, or edge cases without seeing the full solution right away.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Footer bar */}
            <div className="p-3 bg-[#FAF6EE] dark:bg-[#18191E] border-t-2 border-black dark:border-zinc-700 flex items-center justify-between text-xs">
              <span className="text-slate-500 dark:text-zinc-400 font-bold text-[11px] flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> Socratic AI Active
              </span>
              <button
                onClick={() => setIsOpen(false)}
                className="neo-btn bg-[#FECDD3] text-black px-4 py-1 text-xs font-black border-2 border-black shadow-[0_2px_0_0_#18181B] hover:translate-y-[-1px] active:translate-y-[1px] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
