"use client";

import { Topic } from "./curriculum";
import { ArrowLeft, BookOpen, HelpCircle, Layers, ChevronRight, CheckCircle } from "lucide-react";

interface Props {
  topic: Topic;
  progress: { lessonsCompleted: string[]; quizScores: number[]; flashcardsReviewed: string[] };
  onBack: () => void;
  onStartLesson: (lessonId: string) => void;
  onStartQuiz: () => void;
  onStartFlashcards: () => void;
}

export default function TopicScreen({ topic, progress, onBack, onStartLesson, onStartQuiz, onStartFlashcards }: Props) {
  const avgScore = progress.quizScores.length > 0
    ? Math.round(progress.quizScores.reduce((a, b) => a + b, 0) / progress.quizScores.length)
    : null;

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className={`bg-gradient-to-br ${topic.color} text-white px-4 pt-8 pb-6`}>
        <button onClick={onBack} className="flex items-center gap-1 text-white/70 hover:text-white mb-4 transition-colors">
          <ArrowLeft size={18} />
          <span className="text-sm">Back</span>
        </button>
        <div className="flex items-center gap-3 mb-3">
          <div className="text-4xl">{topic.emoji}</div>
          <div>
            <h1 className="text-xl font-bold">{topic.title}</h1>
            <p className="text-white/70 text-sm">CFA Level 1 · {topic.cfaWeight}</p>
          </div>
        </div>
        <p className="text-white/80 text-sm">{topic.description}</p>

        {/* Stats row */}
        <div className="flex gap-3 mt-4">
          <div className="bg-white/15 rounded-xl px-3 py-2 flex-1 text-center">
            <div className="text-xl font-bold">{progress.lessonsCompleted.length}/{topic.lessons.length}</div>
            <div className="text-xs text-white/70">Lessons</div>
          </div>
          <div className="bg-white/15 rounded-xl px-3 py-2 flex-1 text-center">
            <div className="text-xl font-bold">{avgScore !== null ? `${avgScore}%` : '—'}</div>
            <div className="text-xs text-white/70">Quiz Avg</div>
          </div>
          <div className="bg-white/15 rounded-xl px-3 py-2 flex-1 text-center">
            <div className="text-xl font-bold">{progress.flashcardsReviewed.length}/{topic.flashcards.length}</div>
            <div className="text-xs text-white/70">Cards</div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {/* Lessons */}
        <section>
          <div className="flex items-center gap-2 mb-3">
            <BookOpen size={16} className="text-slate-500" />
            <h2 className="font-semibold text-slate-700 dark:text-slate-300">Lessons</h2>
          </div>
          <div className="space-y-2">
            {topic.lessons.map((lesson, idx) => {
              const done = progress.lessonsCompleted.includes(lesson.id);
              return (
                <button
                  key={lesson.id}
                  onClick={() => onStartLesson(lesson.id)}
                  className="w-full flex items-center gap-3 bg-white dark:bg-slate-800 rounded-xl p-3 border border-slate-100 dark:border-slate-700 active:scale-95 transition-transform text-left hover:shadow-sm"
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${done ? 'bg-green-100 dark:bg-green-900/40' : 'bg-slate-100 dark:bg-slate-700'}`}>
                    {done ? (
                      <CheckCircle size={16} className="text-green-600 dark:text-green-400" />
                    ) : (
                      <span className="text-sm font-semibold text-slate-500">{idx + 1}</span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium leading-tight ${done ? 'text-slate-500 dark:text-slate-400' : 'text-slate-900 dark:text-slate-100'}`}>
                      {lesson.title}
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">{lesson.duration} min read</p>
                  </div>
                  <ChevronRight size={16} className="text-slate-300 flex-shrink-0" />
                </button>
              );
            })}
          </div>
        </section>

        {/* Practice */}
        <section>
          <div className="flex items-center gap-2 mb-3">
            <HelpCircle size={16} className="text-slate-500" />
            <h2 className="font-semibold text-slate-700 dark:text-slate-300">Practice</h2>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={onStartQuiz}
              className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-slate-100 dark:border-slate-700 active:scale-95 transition-transform hover:shadow-sm text-left"
            >
              <HelpCircle size={24} className="text-indigo-500 mb-2" />
              <p className="font-semibold text-slate-900 dark:text-slate-100 text-sm">Quiz</p>
              <p className="text-xs text-slate-400">{topic.quiz.length} questions</p>
              {avgScore !== null && (
                <p className={`text-xs font-semibold mt-1 ${avgScore >= 80 ? 'text-green-600' : avgScore >= 60 ? 'text-yellow-600' : 'text-red-500'}`}>
                  Best: {avgScore}%
                </p>
              )}
            </button>
            <button
              onClick={onStartFlashcards}
              className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-slate-100 dark:border-slate-700 active:scale-95 transition-transform hover:shadow-sm text-left"
            >
              <Layers size={24} className="text-orange-500 mb-2" />
              <p className="font-semibold text-slate-900 dark:text-slate-100 text-sm">Flashcards</p>
              <p className="text-xs text-slate-400">{topic.flashcards.length} cards</p>
              {progress.flashcardsReviewed.length > 0 && (
                <p className="text-xs font-semibold mt-1 text-blue-600">
                  {progress.flashcardsReviewed.length} reviewed
                </p>
              )}
            </button>
          </div>
        </section>

        {/* Key concepts preview */}
        <section>
          <h2 className="font-semibold text-slate-700 dark:text-slate-300 mb-3 text-sm">What you'll learn</h2>
          <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 space-y-2">
            {topic.lessons.flatMap(l => l.keyPoints).slice(0, 6).map((point, i) => (
              <div key={i} className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-1.5 flex-shrink-0" />
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-snug">{point}</p>
              </div>
            ))}
          </div>
        </section>
        <div className="h-4" />
      </div>
    </div>
  );
}
