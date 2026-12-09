import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { useTheme } from './hooks/useTheme';
import { useUserData } from './hooks/useUserData';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { MobileNav } from './components/MobileNav';
import { HintLadderDrawer } from './components/HintLadderDrawer';
import { StruggleModal } from './components/StruggleModal';
import { PersonalNoteModal } from './components/PersonalNoteModal';
import { FloatingMentorBot } from './components/FloatingMentorBot';
import { QuickSearchModal } from './components/QuickSearchModal';
import { ErrorBoundary } from './components/ErrorBoundary';

// Pages
import { DashboardPage } from './pages/DashboardPage';
import { RoadmapPage } from './pages/RoadmapPage';
import { TopicDetailPage } from './pages/TopicDetailPage';
import { StudyPlannerPage } from './pages/StudyPlannerPage';
import { RevisionPage } from './pages/RevisionPage';
import { PatternHelperPage } from './pages/PatternHelperPage';
import { ComplexityGuidePage } from './pages/ComplexityGuidePage';
import { TemplatesPage } from './pages/TemplatesPage';
import { MockOAPage } from './pages/MockOAPage';
import { ResourcesPage } from './pages/ResourcesPage';

import { PROBLEM_MAP } from './data/problems';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const {
    progressMap,
    notesMap,
    studyPlan,
    streakInfo,
    dueRevisions,
    allRevisionQueue,
    weeklyStats,
    mistakeStats,
    mockHistory,
    markProblemStatus,
    setHintsRevealed,
    resolveRevision,
    saveProblemNote,
    saveStudyPlan,
    togglePlanDay,
    saveMockAssessment,
    language,
    setLanguage
  } = useUserData();

  // Global Modal States
  const [activeHintProblem, setActiveHintProblem] = useState(null);
  const [activeStruggleProblem, setActiveStruggleProblem] = useState(null);
  const [activeNoteProblem, setActiveNoteProblem] = useState(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Global Keyboard Shortcuts (Ctrl+K for search, Esc to close modals)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        if (isSearchOpen) setIsSearchOpen(false);
        else if (activeHintProblem) setActiveHintProblem(null);
        else if (activeStruggleProblem) setActiveStruggleProblem(null);
        else if (activeNoteProblem) setActiveNoteProblem(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen, activeHintProblem, activeStruggleProblem, activeNoteProblem]);

  const handleOpenHints = (problem) => {
    setActiveHintProblem(problem);
  };

  const handleCloseHints = () => {
    setActiveHintProblem(null);
  };

  const handleOpenNote = (problem) => {
    setActiveNoteProblem(problem);
  };

  const handleCloseNote = () => {
    setActiveNoteProblem(null);
  };

  const handleStatusChange = (problemId, status) => {
    if (status === 'struggled') {
      const p = PROBLEM_MAP[problemId];
      if (p) setActiveStruggleProblem(p);
    } else {
      markProblemStatus(problemId, status);
    }
  };

  const handleStruggleConfirm = (problemId, reason) => {
    markProblemStatus(problemId, 'struggled', reason);
    setActiveStruggleProblem(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EE] dark:bg-[#121316] text-[#18181B] dark:text-[#F4F4F5] transition-colors w-full max-w-full overflow-x-hidden">
      {/* Top Navbar */}
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        streak={streakInfo.currentStreak}
        dueCount={dueRevisions.length}
        language={language}
        onSelectLanguage={setLanguage}
        onOpenSearch={() => setIsSearchOpen(true)}
      />

      <div className="flex-1 flex w-full min-w-0 overflow-x-hidden">
        {/* Desktop Sidebar */}
        <Sidebar dueCount={dueRevisions.length} />

        {/* Main Content Area */}
        <main className="flex-1 px-3 sm:px-6 lg:px-8 py-4 sm:py-6 pb-24 lg:pb-8 w-full min-w-0 overflow-x-hidden">
          <ErrorBoundary>
            <Routes>
              <Route
                path="/"
                element={
                  <DashboardPage
                    progressMap={progressMap}
                    dueRevisions={dueRevisions}
                    weeklyStats={weeklyStats}
                    mistakeStats={mistakeStats}
                    streakInfo={streakInfo}
                    studyPlan={studyPlan}
                    onToggleDay={togglePlanDay}
                  />
                }
              />
              <Route
                path="/roadmap"
                element={<RoadmapPage progressMap={progressMap} />}
              />
              <Route
                path="/topic/:topicId"
                element={
                  <TopicDetailPage
                    progressMap={progressMap}
                    notesMap={notesMap}
                    onOpenHints={handleOpenHints}
                    onOpenNote={handleOpenNote}
                    onMarkStatus={handleStatusChange}
                  />
                }
              />
              <Route
                path="/planner"
                element={
                  <StudyPlannerPage
                    studyPlan={studyPlan}
                    onSavePlan={saveStudyPlan}
                    onToggleDay={togglePlanDay}
                  />
                }
              />
              <Route
                path="/revision"
                element={
                  <RevisionPage
                    dueRevisions={dueRevisions}
                    allRevisionQueue={allRevisionQueue}
                    progressMap={progressMap}
                    notesMap={notesMap}
                    onResolveRevision={resolveRevision}
                    onOpenHints={handleOpenHints}
                    onOpenNote={handleOpenNote}
                    onMarkStatus={handleStatusChange}
                  />
                }
              />
              <Route
                path="/pattern-helper"
                element={<PatternHelperPage />}
              />
              <Route
                path="/complexity-guide"
                element={<ComplexityGuidePage />}
              />
              <Route
                path="/templates"
                element={
                  <TemplatesPage
                    notesMap={notesMap}
                    preferredLanguage={language}
                    onSelectLanguage={setLanguage}
                  />
                }
              />
              <Route
                path="/mock"
                element={
                  <MockOAPage
                    mockHistory={mockHistory}
                    onSaveAssessment={saveMockAssessment}
                    preferredLanguage={language}
                    onMarkStatus={handleStatusChange}
                  />
                }
              />
              <Route
                path="/resources"
                element={<ResourcesPage />}
              />
            </Routes>
          </ErrorBoundary>

          {/* Site Footer with Creator Attribution */}
          <footer className="mt-8 pt-4 border-t-2 border-black/10 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-600 dark:text-zinc-400 font-semibold">
            <div>
              © {new Date().getFullYear()} <span className="font-black text-[#18181B] dark:text-white">DSA Strategy Hub</span> — Socratic AI DSA Mentor
            </div>
            <div className="flex flex-wrap items-center justify-center sm:justify-end gap-2">
              <span>
                Crafted for Curious Minds by{' '}
                <span className="font-black text-[#18181B] dark:text-white">Aryma Lakhera</span>
              </span>
              <a
                href="https://github.com/Arymalakhera"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white dark:bg-[#1C1D22] border border-black/20 dark:border-zinc-700 text-[#18181B] dark:text-white font-bold hover:border-black dark:hover:border-zinc-500 transition-colors"
                title="GitHub: Arymalakhera"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-3.5 h-3.5 fill-current shrink-0"
                  aria-hidden="true"
                >
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                </svg>
                <span>Arymalakhera</span>
              </a>
            </div>
          </footer>
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <MobileNav
        dueCount={dueRevisions.length}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {/* Hint Ladder Drawer Modal */}
      {activeHintProblem && (
        <HintLadderDrawer
          problem={activeHintProblem}
          isOpen={Boolean(activeHintProblem)}
          onClose={handleCloseHints}
          currentHintsCount={progressMap[activeHintProblem.id]?.hintsRevealed || 0}
          onHintRevealed={setHintsRevealed}
          status={progressMap[activeHintProblem.id]?.status || 'not_started'}
          onMarkStatus={handleStatusChange}
          onOpenNote={handleOpenNote}
          preferredLanguage={language}
        />
      )}

      {/* Mistake Journal Reason Modal */}
      {activeStruggleProblem && (
        <StruggleModal
          problem={activeStruggleProblem}
          isOpen={Boolean(activeStruggleProblem)}
          onClose={() => setActiveStruggleProblem(null)}
          onConfirm={handleStruggleConfirm}
        />
      )}

      {/* Personal Note Modal */}
      {activeNoteProblem && (
        <PersonalNoteModal
          problem={activeNoteProblem}
          initialNote={notesMap[activeNoteProblem.id] || ''}
          isOpen={Boolean(activeNoteProblem)}
          onClose={handleCloseNote}
          onSave={saveProblemNote}
        />
      )}

      {/* Global Floating Animated Socratic Mentor Bot (Option 3) */}
      <FloatingMentorBot
        onOpenProblemHints={handleOpenHints}
        activeProblem={activeHintProblem}
      />

      {/* Global Quick Problem Search Modal (Ctrl+K) */}
      <QuickSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectProblem={handleOpenHints}
      />
    </div>
  );
}
