import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  GraduationCap, MessageSquare, BookOpen, Clock, Brain,
  ArrowLeft, Trophy, Calculator, Calendar, FileText, Sparkles,
} from 'lucide-react';
import { StudentChat } from './components/StudentChat';
import { SubjectsManager } from './components/SubjectsManager';
import { PomodoroTimer } from './components/PomodoroTimer';
import { FlashcardsStudy } from './components/FlashcardsStudy';
import { ExamSimulator } from './components/ExamSimulator';
import { FinalGradeCalculator } from './components/FinalGradeCalculator';
import { ClassScheduleGrid } from './components/ClassScheduleGrid';
import { FocusSoundscape } from './components/FocusSoundscape';
import { AcademicBadges } from './components/AcademicBadges';
import { SubjectMentors, SUBJECT_MENTORS } from './components/SubjectMentors';
import { useStudentXP } from './hooks/useStudentXP';
import { useTranslation } from '../../i18n';
import { SPRING_TAB, EASE_OUT_QUINT } from '../../components/motion';

type StudentTab = 'mentors' | 'chat' | 'subjects' | 'exam' | 'calculator' | 'schedule' | 'pomodoro' | 'flashcards' | 'badges';

export const StudentsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<StudentTab>('mentors');
  const navigate = useNavigate();
  const { totalXP, currentLevel } = useStudentXP();
  const { t, formatNumber } = useTranslation();

  const tabItems: { id: StudentTab; label: string; icon: React.ReactNode }[] = [
    { id: 'mentors', label: `${t('students.subjectMentorsTitle')} (${SUBJECT_MENTORS.length})`, icon: <Sparkles size={16} /> },
    { id: 'chat', label: t('students.aiTutorTitle'), icon: <MessageSquare size={16} /> },
    { id: 'subjects', label: t('students.subjects'), icon: <BookOpen size={16} /> },
    { id: 'exam', label: t('students.examSimulatorTitle'), icon: <FileText size={16} /> },
    { id: 'calculator', label: t('students.gradeCalculator'), icon: <Calculator size={16} /> },
    { id: 'schedule', label: t('students.schedule'), icon: <Calendar size={16} /> },
    { id: 'pomodoro', label: t('students.pomodoroTitle'), icon: <Clock size={16} /> },
    { id: 'flashcards', label: t('learning.flashcards'), icon: <Brain size={16} /> },
    { id: 'badges', label: t('students.academicBadgesTitle'), icon: <Trophy size={16} /> },
  ];

  return (
    <div className="space-y-7 max-w-7xl mx-auto pb-12">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-zinc-200/80 dark:border-white/[0.08] pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => navigate('/app')}
              className="p-2 rounded-xl text-zinc-500 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/[0.06] press-tactile flex items-center gap-1 font-semibold text-xs cursor-pointer"
              title={t('common.back')}
            >
              <ArrowLeft size={16} />
              <span>{t('common.back')}</span>
            </button>
            <div className="p-2 rounded-xl bg-indigo-600 text-white shadow-xs">
              <GraduationCap size={20} />
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-zinc-950 dark:text-white tracking-tight">
              {t('students.title')}
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 pl-1">
            {t('students.subtitle')}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setActiveTab('badges')}
          className="px-3.5 py-1.5 rounded-full bg-amber-500/10 hover:bg-amber-500/15 text-amber-700 dark:text-amber-400 font-semibold text-xs border border-amber-500/25 flex items-center gap-1.5 press-tactile cursor-pointer tabular-nums"
        >
          <Trophy size={14} />
          <span>
            {currentLevel.icon} {t('dashboard.level')} {currentLevel.level} · {currentLevel.name} (+{formatNumber(totalXP)} XP)
          </span>
        </button>
      </div>

      {/* Sliding Pill Tabs Navigation */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none border-b border-zinc-200/70 dark:border-white/[0.07]">
        {tabItems.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`relative px-3.5 py-2 rounded-xl font-semibold text-xs sm:text-sm transition-colors duration-150 flex items-center gap-2 shrink-0 cursor-pointer ${
                isActive
                  ? 'text-white'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 hover:bg-zinc-100/80 dark:hover:bg-white/[0.05]'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="students-tab-pill"
                  transition={SPRING_TAB}
                  className="absolute inset-0 rounded-xl bg-indigo-600 shadow-xs"
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-2">
                {tab.icon}
                <span>{tab.label}</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Tab Contents with crisp subtle entrance */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.18, ease: EASE_OUT_QUINT }}
          className="pt-1"
        >
          {activeTab === 'mentors' && <SubjectMentors />}
          {activeTab === 'chat' && <StudentChat />}
          {activeTab === 'subjects' && <SubjectsManager />}
          {activeTab === 'exam' && <ExamSimulator />}
          {activeTab === 'calculator' && <FinalGradeCalculator />}
          {activeTab === 'schedule' && <ClassScheduleGrid />}
          {activeTab === 'pomodoro' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <PomodoroTimer />
              </div>
              <div>
                <FocusSoundscape />
              </div>
            </div>
          )}
          {activeTab === 'flashcards' && <FlashcardsStudy />}
          {activeTab === 'badges' && <AcademicBadges />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default StudentsPage;
