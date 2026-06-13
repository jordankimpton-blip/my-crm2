"use client";

import { topics } from "./curriculum";
import { Trophy, BookOpen, HelpCircle, Layers, TrendingUp, Award } from "lucide-react";

interface Props {
  progress: Record<string, { lessonsCompleted: string[]; quizScores: number[]; flashcardsReviewed: string[] }>;
  streak: number;
  totalXP: number;
}

export default function ProgressScreen({ progress, streak, totalXP }: Props) {
  const totalLessons = topics.reduce((s, t) => s + t.lessons.length, 0);
  const totalQuestions = topics.reduce((s, t) => s + t.quiz.length, 0);
  const totalCards = topics.reduce((s, t) => s + t.flashcards.length, 0);

  const completedLessons = Object.values(progress).reduce((s, p) => s + p.lessonsCompleted.length, 0);
  const totalQuizAttempts = Object.values(progress).reduce((s, p) => s + p.quizScores.length, 0);
  const completedCards = Object.values(progress).reduce((s, p) => s + p.flashcardsReviewed.length, 0);

  const allScores = Object.values(progress).flatMap(p => p.quizScores);
  const avgScore = allScores.length > 0 ? Math.round(allScores.reduce((a, b) => a + b, 0) / allScores.length) : null;

  const overallProgress = Math.round((completedLessons / totalLessons) * 100);

  // Level calculation
  const level = Math.floor(totalXP / 100) + 1;
  const xpToNextLevel = 100 - (totalXP % 100);

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white px-4 pt-8 pb-6">
        <h1 className="text-2xl font-bold mb-1">Your Progress</h1>
        <p className="text-slate-400 text-sm">CFA Level 1 Journey</p>

        {/* Level & XP */}
        <div className="bg-white/5 rounded-xl p-4 mt-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Award className="text-yellow-400" size={20} />
              <span className="font-semibold">Level {level}</span>
            </div>
            <span className="text-slate-400 text-sm">{totalXP} XP total</span>
          </div>
          <div className="w-full bg-white/10 rounded-full h-2">
            <div className="bg-gradient-to-r from-yellow-400 to-orange-500 h-2 rounded-full transition-all" style={{ width: `${(totalXP % 100)}%` }} />
          </div>
          <p className="text-xs text-slate-400 mt-1">{xpToNextLevel} XP to Level {level + 1}</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-slate-100 dark:border-slate-700">
            <div className="flex items-center gap-2 mb-1">
              <BookOpen size={16} className="text-blue-500" />
              <span className="text-xs text-slate-500">Lessons</span>
            </div>
            <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">{completedLessons}<span className="text-sm text-slate-400 font-normal">/{totalLessons}</span></p>
            <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-1.5 mt-2">
              <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: `${(completedLessons/totalLessons)*100}%` }} />
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-slate-100 dark:border-slate-700">
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp size={16} className="text-green-500" />
              <span className="text-xs text-slate-500">Quiz Avg</span>
            </div>
            <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">{avgScore !== null ? `${avgScore}%` : '—'}</p>
            {avgScore !== null && (
              <p className="text-xs mt-1 text-slate-400">{totalQuizAttempts} attempts</p>
            )}
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-slate-100 dark:border-slate-700">
            <div className="flex items-center gap-2 mb-1">
              <Layers size={16} className="text-orange-500" />
              <span className="text-xs text-slate-500">Flashcards</span>
            </div>
            <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">{completedCards}<span className="text-sm text-slate-400 font-normal">/{totalCards}</span></p>
            <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-1.5 mt-2">
              <div className="bg-orange-500 h-1.5 rounded-full" style={{ width: `${(completedCards/totalCards)*100}%` }} />
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-slate-100 dark:border-slate-700">
            <div className="flex items-center gap-2 mb-1">
              <Trophy size={16} className="text-yellow-500" />
              <span className="text-xs text-slate-500">Streak</span>
            </div>
            <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">{streak}<span className="text-sm text-slate-400 font-normal"> days</span></p>
            <p className="text-xs mt-1 text-slate-400">Keep it going!</p>
          </div>
        </div>

        {/* Per-topic breakdown */}
        <div>
          <h2 className="font-semibold text-slate-700 dark:text-slate-300 mb-3 text-sm">Topic Breakdown</h2>
          <div className="space-y-2">
            {topics.map((topic) => {
              const p = progress[topic.id] || { lessonsCompleted: [], quizScores: [], flashcardsReviewed: [] };
              const lessonPct = Math.round((p.lessonsCompleted.length / topic.lessons.length) * 100);
              const topicAvg = p.quizScores.length > 0
                ? Math.round(p.quizScores.reduce((a, b) => a + b, 0) / p.quizScores.length)
                : null;

              return (
                <div key={topic.id} className="bg-white dark:bg-slate-800 rounded-xl p-3 border border-slate-100 dark:border-slate-700">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-lg">{topic.emoji}</span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-slate-800 dark:text-slate-200">{topic.title}</span>
                        <div className="flex items-center gap-2">
                          {topicAvg !== null && (
                            <span className={`text-xs font-semibold px-1.5 py-0.5 rounded ${topicAvg >= 80 ? 'text-green-600 bg-green-50 dark:bg-green-900/30' : topicAvg >= 60 ? 'text-yellow-600 bg-yellow-50 dark:bg-yellow-900/30' : 'text-red-500 bg-red-50 dark:bg-red-900/30'}`}>
                              {topicAvg}%
                            </span>
                          )}
                          <span className="text-xs text-slate-400">{lessonPct}%</span>
                        </div>
                      </div>
                      <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-1.5 mt-1.5">
                        <div
                          className={`h-1.5 rounded-full bg-gradient-to-r ${topic.color} transition-all`}
                          style={{ width: `${lessonPct}%` }}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-3 text-xs text-slate-400 ml-7">
                    <span>{p.lessonsCompleted.length}/{topic.lessons.length} lessons</span>
                    <span>{p.flashcardsReviewed.length}/{topic.flashcards.length} cards</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* CFA Exam readiness */}
        <div className="bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-indigo-950/30 dark:to-blue-950/30 rounded-xl p-4 border border-indigo-100 dark:border-indigo-800">
          <h3 className="font-semibold text-indigo-900 dark:text-indigo-300 text-sm mb-2">CFA Level 1 Readiness</h3>
          <div className="flex items-center gap-3">
            <div className="relative w-16 h-16 flex-shrink-0">
              <svg className="w-16 h-16 -rotate-90" viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="#e2e8f0" strokeWidth="3" />
                <circle
                  cx="18" cy="18" r="15.9" fill="none"
                  stroke="url(#grad)" strokeWidth="3"
                  strokeDasharray={`${overallProgress} ${100 - overallProgress}`}
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#6366f1" />
                    <stop offset="100%" stopColor="#3b82f6" />
                  </linearGradient>
                </defs>
              </svg>
              <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-indigo-900 dark:text-indigo-300">
                {overallProgress}%
              </span>
            </div>
            <div>
              <p className="text-sm text-indigo-800 dark:text-indigo-300 font-medium">
                {overallProgress < 25 ? "Just getting started" : overallProgress < 50 ? "Building foundations" : overallProgress < 75 ? "Good progress!" : overallProgress < 90 ? "Almost there!" : "Nearly exam-ready!"}
              </p>
              <p className="text-xs text-indigo-600 dark:text-indigo-400 mt-0.5">Complete more lessons and score 80%+ on quizzes to improve readiness</p>
            </div>
          </div>
        </div>
        <div className="h-4" />
      </div>
    </div>
  );
}
