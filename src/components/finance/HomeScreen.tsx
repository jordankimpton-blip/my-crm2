"use client";

import { topics } from "./curriculum";
import { BookOpen, Trophy, Zap, Target } from "lucide-react";

interface Props {
  progress: Record<string, { lessonsCompleted: string[]; quizScores: number[]; flashcardsReviewed: string[] }>;
  onSelectTopic: (topicId: string) => void;
  streak: number;
  totalXP: number;
}

export default function HomeScreen({ progress, onSelectTopic, streak, totalXP }: Props) {
  const overallLessonsCompleted = Object.values(progress).reduce(
    (sum, p) => sum + p.lessonsCompleted.length, 0
  );
  const totalLessons = topics.reduce((sum, t) => sum + t.lessons.length, 0);
  const overallPercent = Math.round((overallLessonsCompleted / totalLessons) * 100);

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white px-4 pt-8 pb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold">CFA Prep</h1>
            <p className="text-slate-400 text-sm">Level 1 Finance Academy</p>
          </div>
          <div className="flex gap-3">
            <div className="flex items-center gap-1 bg-orange-500/20 border border-orange-500/30 rounded-full px-3 py-1">
              <Zap size={14} className="text-orange-400" />
              <span className="text-orange-300 text-sm font-semibold">{streak}d</span>
            </div>
            <div className="flex items-center gap-1 bg-yellow-500/20 border border-yellow-500/30 rounded-full px-3 py-1">
              <Trophy size={14} className="text-yellow-400" />
              <span className="text-yellow-300 text-sm font-semibold">{totalXP} XP</span>
            </div>
          </div>
        </div>

        {/* Overall progress */}
        <div className="bg-white/5 rounded-xl p-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-slate-300">Overall Progress</span>
            <span className="text-sm font-semibold text-white">{overallPercent}%</span>
          </div>
          <div className="w-full bg-white/10 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-blue-400 to-indigo-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${overallPercent}%` }}
            />
          </div>
          <p className="text-xs text-slate-400 mt-1">{overallLessonsCompleted} of {totalLessons} lessons complete</p>
        </div>
      </div>

      {/* Topics Grid */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        <div className="flex items-center gap-2 mb-2">
          <Target size={16} className="text-slate-500" />
          <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Topics</h2>
        </div>

        {topics.map((topic) => {
          const topicProgress = progress[topic.id] || { lessonsCompleted: [], quizScores: [], flashcardsReviewed: [] };
          const lessonPercent = Math.round((topicProgress.lessonsCompleted.length / topic.lessons.length) * 100);
          const avgScore = topicProgress.quizScores.length > 0
            ? Math.round(topicProgress.quizScores.reduce((a, b) => a + b, 0) / topicProgress.quizScores.length)
            : null;

          return (
            <button
              key={topic.id}
              onClick={() => onSelectTopic(topic.id)}
              className="w-full text-left bg-white dark:bg-slate-800 rounded-2xl p-4 shadow-sm border border-slate-100 dark:border-slate-700 active:scale-95 transition-transform hover:shadow-md"
            >
              <div className="flex items-start gap-3">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${topic.color} flex items-center justify-center text-2xl flex-shrink-0`}>
                  {topic.emoji}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-0.5">
                    <h3 className="font-semibold text-slate-900 dark:text-slate-100 text-sm leading-tight">{topic.title}</h3>
                    <div className="flex items-center gap-1 flex-shrink-0 ml-2">
                      {avgScore !== null && (
                        <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${avgScore >= 80 ? 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400' : avgScore >= 60 ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-400' : 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400'}`}>
                          {avgScore}%
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-2 leading-tight">{topic.description}</p>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-slate-100 dark:bg-slate-700 rounded-full h-1.5">
                      <div
                        className={`h-1.5 rounded-full bg-gradient-to-r ${topic.color} transition-all duration-500`}
                        style={{ width: `${lessonPercent}%` }}
                      />
                    </div>
                    <div className="flex items-center gap-1 flex-shrink-0">
                      <BookOpen size={11} className="text-slate-400" />
                      <span className="text-xs text-slate-400">{topicProgress.lessonsCompleted.length}/{topic.lessons.length}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-2 flex gap-2">
                <span className="text-xs bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 px-2 py-0.5 rounded-full">
                  CFA: {topic.cfaWeight}
                </span>
                <span className="text-xs bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 px-2 py-0.5 rounded-full">
                  {topic.lessons.length} lessons · {topic.quiz.length} questions
                </span>
              </div>
            </button>
          );
        })}
        <div className="h-4" />
      </div>
    </div>
  );
}
