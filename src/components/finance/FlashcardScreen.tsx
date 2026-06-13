"use client";

import { useState } from "react";
import { Topic } from "./curriculum";
import { ArrowLeft, RotateCcw, ChevronLeft, ChevronRight, CheckCircle, X } from "lucide-react";

interface Props {
  topic: Topic;
  reviewedIds: string[];
  onBack: () => void;
  onReviewed: (cardId: string) => void;
}

export default function FlashcardScreen({ topic, reviewedIds, onBack, onReviewed }: Props) {
  const [cards] = useState(() => [...topic.flashcards].sort(() => Math.random() - 0.5));
  const [currentIdx, setCurrentIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [done, setDone] = useState<Set<string>>(new Set());

  const card = cards[currentIdx];
  const totalDone = done.size;
  const progress = ((currentIdx) / cards.length) * 100;

  function handleKnow() {
    setDone(d => new Set([...d, card.id]));
    onReviewed(card.id);
    advance();
  }

  function handleDontKnow() {
    advance();
  }

  function advance() {
    setFlipped(false);
    setTimeout(() => {
      if (currentIdx + 1 >= cards.length) {
        setCurrentIdx(0); // loop back
      } else {
        setCurrentIdx(i => i + 1);
      }
    }, 150);
  }

  function formatBack(text: string) {
    return text.split("\n").map((line, i) => {
      if (line.trim() === "") return <div key={i} className="h-1" />;
      return <p key={i} className="text-sm leading-relaxed">{line}</p>;
    });
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className={`bg-gradient-to-br ${topic.color} text-white px-4 pt-8 pb-4`}>
        <button onClick={onBack} className="flex items-center gap-1 text-white/70 hover:text-white mb-3 transition-colors">
          <ArrowLeft size={18} />
          <span className="text-sm">Back</span>
        </button>
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-base font-bold">Flashcards: {topic.title}</h1>
          <span className="text-white/70 text-sm">{currentIdx + 1}/{cards.length}</span>
        </div>
        <div className="w-full bg-white/20 rounded-full h-2">
          <div className="bg-white h-2 rounded-full transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>
        <p className="text-white/60 text-xs mt-1">{totalDone} marked as known</p>
      </div>

      <div className="flex-1 flex flex-col px-4 py-6">
        {/* Card */}
        <div
          className="flex-1 flex items-center justify-center cursor-pointer"
          onClick={() => setFlipped(f => !f)}
        >
          <div className="w-full max-w-sm">
            <div
              className={`relative w-full transition-all duration-300 ${flipped ? "min-h-56" : "min-h-48"}`}
              style={{ perspective: "1000px" }}
            >
              {!flipped ? (
                <div className="w-full min-h-48 bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-700 p-6 flex flex-col justify-center items-center text-center">
                  <div className="text-xs text-slate-400 uppercase tracking-wider mb-4">Front — tap to reveal</div>
                  <p className="text-lg font-semibold text-slate-900 dark:text-slate-100 leading-snug">{card.front}</p>
                  <div className="mt-4 flex gap-1">
                    <div className="w-2 h-2 rounded-full bg-indigo-200 dark:bg-indigo-700" />
                    <div className="w-2 h-2 rounded-full bg-indigo-400 dark:bg-indigo-500" />
                    <div className="w-2 h-2 rounded-full bg-indigo-200 dark:bg-indigo-700" />
                  </div>
                </div>
              ) : (
                <div className={`w-full min-h-56 ${topic.bgGradient} rounded-2xl shadow-lg border border-indigo-100 dark:border-indigo-800 p-6 flex flex-col justify-center`}>
                  <div className="text-xs text-indigo-500 dark:text-indigo-400 uppercase tracking-wider mb-3">Answer</div>
                  <div className="text-slate-800 dark:text-slate-200 space-y-1 font-medium">
                    {formatBack(card.back)}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Card navigation hint */}
        {!flipped && (
          <p className="text-center text-slate-400 text-xs mb-4">Tap the card to see the answer</p>
        )}

        {/* Action buttons — show after flip */}
        {flipped && (
          <div className="space-y-3 mt-2">
            <p className="text-center text-sm text-slate-500 dark:text-slate-400">Did you know this?</p>
            <div className="flex gap-3">
              <button
                onClick={handleDontKnow}
                className="flex-1 h-12 rounded-xl border-2 border-red-200 dark:border-red-800 text-red-500 font-semibold flex items-center justify-center gap-2 active:scale-95 transition-transform hover:bg-red-50 dark:hover:bg-red-950/20"
              >
                <X size={18} />
                Not yet
              </button>
              <button
                onClick={handleKnow}
                className="flex-1 h-12 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold flex items-center justify-center gap-2 active:scale-95 transition-transform"
              >
                <CheckCircle size={18} />
                Got it!
              </button>
            </div>
          </div>
        )}

        {/* Nav arrows */}
        <div className="flex justify-between mt-4">
          <button
            onClick={() => { setFlipped(false); setCurrentIdx(i => Math.max(0, i - 1)); }}
            disabled={currentIdx === 0}
            className="flex items-center gap-1 text-slate-400 disabled:opacity-30 active:scale-95 transition-transform"
          >
            <ChevronLeft size={20} />
            <span className="text-sm">Prev</span>
          </button>
          <button
            onClick={() => { setFlipped(false); setCurrentIdx(i => Math.min(cards.length - 1, i + 1)); }}
            disabled={currentIdx === cards.length - 1}
            className="flex items-center gap-1 text-slate-400 disabled:opacity-30 active:scale-95 transition-transform"
          >
            <span className="text-sm">Next</span>
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
