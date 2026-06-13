"use client";

import { useState } from "react";
import { Topic, Lesson } from "./curriculum";
import { ArrowLeft, ChevronLeft, ChevronRight, CheckCircle } from "lucide-react";

interface Props {
  topic: Topic;
  lesson: Lesson;
  onBack: () => void;
  onComplete: (lessonId: string) => void;
  isCompleted: boolean;
}

function parseBold(line: string) {
  return line.split(/(\*\*[^*]+\*\*)/).map((part, j) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={j} className="font-semibold text-slate-900 dark:text-slate-100">{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

function renderContent(text: string) {
  const lines = text.split("\n");
  return lines.map((line, i) => {
    if (line.trim() === "") return <div key={i} className="h-2" />;
    if (line.startsWith("• ") || line.startsWith("•")) {
      const content = line.replace(/^•\s*/, "");
      return (
        <div key={i} className="flex gap-2 ml-2">
          <span className="text-indigo-500 mt-0.5 flex-shrink-0">•</span>
          <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed">{parseBold(content)}</p>
        </div>
      );
    }
    if (/^\d+\.\s/.test(line)) {
      const num = line.match(/^(\d+)\.\s/)![1];
      const content = line.replace(/^\d+\.\s/, "");
      return (
        <div key={i} className="flex gap-2 ml-2">
          <span className="text-indigo-500 font-semibold text-sm flex-shrink-0">{num}.</span>
          <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed">{parseBold(content)}</p>
        </div>
      );
    }
    return (
      <p key={i} className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed">{parseBold(line)}</p>
    );
  });
}

export default function LessonScreen({ topic, lesson, onBack, onComplete, isCompleted }: Props) {
  const [page, setPage] = useState(0);
  const totalPages = lesson.content.length;
  const progress = ((page + 1) / totalPages) * 100;

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className={`bg-gradient-to-br ${topic.color} text-white px-4 pt-8 pb-4`}>
        <button onClick={onBack} className="flex items-center gap-1 text-white/70 hover:text-white mb-3 transition-colors">
          <ArrowLeft size={18} />
          <span className="text-sm">Back</span>
        </button>
        <div className="flex items-center justify-between mb-1">
          <h1 className="text-base font-bold leading-tight flex-1 pr-2">{lesson.title}</h1>
          <span className="text-white/70 text-sm flex-shrink-0">{lesson.duration} min</span>
        </div>
        {/* Progress bar */}
        <div className="w-full bg-white/20 rounded-full h-1.5 mt-3">
          <div
            className="bg-white h-1.5 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-white/60 text-xs">{page + 1} of {totalPages}</span>
          {isCompleted && <span className="text-white/80 text-xs flex items-center gap-1"><CheckCircle size={12} /> Completed</span>}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 py-5">
        <div className="space-y-3 max-w-prose">
          {renderContent(lesson.content[page])}
        </div>

        {/* Key points on last page */}
        {page === totalPages - 1 && (
          <div className="mt-6 bg-indigo-50 dark:bg-indigo-950/30 rounded-xl p-4 border border-indigo-100 dark:border-indigo-800">
            <h3 className="font-semibold text-indigo-900 dark:text-indigo-300 text-sm mb-3">Key Takeaways</h3>
            <div className="space-y-2">
              {lesson.keyPoints.map((point, i) => (
                <div key={i} className="flex items-start gap-2">
                  <CheckCircle size={14} className="text-indigo-500 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-indigo-800 dark:text-indigo-300 leading-snug">{point}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="px-4 pb-6 pt-3 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900">
        <div className="flex gap-3">
          <button
            onClick={() => setPage(p => Math.max(0, p - 1))}
            disabled={page === 0}
            className="flex items-center justify-center w-12 h-12 rounded-xl border border-slate-200 dark:border-slate-700 disabled:opacity-30 active:scale-95 transition-transform"
          >
            <ChevronLeft size={20} className="text-slate-600 dark:text-slate-400" />
          </button>

          {page < totalPages - 1 ? (
            <button
              onClick={() => setPage(p => p + 1)}
              className={`flex-1 h-12 rounded-xl bg-gradient-to-r ${topic.color} text-white font-semibold flex items-center justify-center gap-2 active:scale-95 transition-transform`}
            >
              Next
              <ChevronRight size={18} />
            </button>
          ) : (
            <button
              onClick={() => onComplete(lesson.id)}
              className="flex-1 h-12 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold flex items-center justify-center gap-2 active:scale-95 transition-transform"
            >
              <CheckCircle size={18} />
              {isCompleted ? "Back to Topic" : "Complete Lesson"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
