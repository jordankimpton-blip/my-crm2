"use client";

import { useState } from "react";
import { Topic, QuizQuestion } from "./curriculum";
import { ArrowLeft, CheckCircle, XCircle, ChevronRight, Trophy, RotateCcw } from "lucide-react";

interface Props {
  topic: Topic;
  onBack: () => void;
  onComplete: (score: number) => void;
}

type AnswerState = "unanswered" | "correct" | "incorrect";

export default function QuizScreen({ topic, onBack, onComplete }: Props) {
  const [questions] = useState(() => [...topic.quiz].sort(() => Math.random() - 0.5));
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answerState, setAnswerState] = useState<AnswerState>("unanswered");
  const [correctCount, setCorrectCount] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [answers, setAnswers] = useState<{ question: QuizQuestion; selected: number; correct: boolean }[]>([]);

  const current = questions[currentIdx];
  const progress = ((currentIdx) / questions.length) * 100;

  function handleSelect(optionIdx: number) {
    if (answerState !== "unanswered") return;
    setSelected(optionIdx);
    const isCorrect = optionIdx === current.correct;
    setAnswerState(isCorrect ? "correct" : "incorrect");
    if (isCorrect) setCorrectCount(c => c + 1);
    setAnswers(prev => [...prev, { question: current, selected: optionIdx, correct: isCorrect }]);
  }

  function handleNext() {
    if (currentIdx + 1 >= questions.length) {
      setShowResults(true);
      // onComplete is called with the score already tracked via answers state
      const correct = answers.filter(a => a.correct).length;
      onComplete(Math.round((correct / questions.length) * 100));
    } else {
      setCurrentIdx(i => i + 1);
      setSelected(null);
      setAnswerState("unanswered");
    }
  }

  function handleRestart() {
    setCurrentIdx(0);
    setSelected(null);
    setAnswerState("unanswered");
    setCorrectCount(0);
    setShowResults(false);
    setAnswers([]);
  }

  const finalScore = Math.round(((answers.filter(a => a.correct).length) / questions.length) * 100);

  if (showResults) {
    return (
      <div className="flex flex-col h-full">
        <div className={`bg-gradient-to-br ${topic.color} text-white px-4 pt-8 pb-6`}>
          <button onClick={onBack} className="flex items-center gap-1 text-white/70 hover:text-white mb-4 transition-colors">
            <ArrowLeft size={18} />
            <span className="text-sm">Back</span>
          </button>
          <h1 className="text-xl font-bold">Quiz Complete!</h1>
          <p className="text-white/70 text-sm">{topic.title}</p>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-6">
          {/* Score */}
          <div className="flex flex-col items-center mb-8">
            <div className={`w-28 h-28 rounded-full flex items-center justify-center text-4xl font-bold mb-3 ${finalScore >= 80 ? 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400' : finalScore >= 60 ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-400' : 'bg-red-100 text-red-600 dark:bg-red-900/40 dark:text-red-400'}`}>
              {finalScore}%
            </div>
            <Trophy className={`mb-1 ${finalScore >= 80 ? 'text-yellow-500' : 'text-slate-400'}`} size={24} />
            <p className="font-semibold text-slate-800 dark:text-slate-200">
              {finalScore >= 80 ? '🎉 Excellent!' : finalScore >= 60 ? '👍 Good effort' : '📚 Keep studying'}
            </p>
            <p className="text-slate-500 text-sm">{answers.filter(a => a.correct).length} of {questions.length} correct</p>
          </div>

          {/* Review */}
          <h3 className="font-semibold text-slate-700 dark:text-slate-300 mb-3 text-sm">Review Answers</h3>
          <div className="space-y-3">
            {answers.map((a, i) => (
              <div key={i} className={`rounded-xl p-4 border ${a.correct ? 'bg-green-50 border-green-200 dark:bg-green-950/20 dark:border-green-800' : 'bg-red-50 border-red-200 dark:bg-red-950/20 dark:border-red-800'}`}>
                <div className="flex items-start gap-2 mb-2">
                  {a.correct ? <CheckCircle size={16} className="text-green-600 flex-shrink-0 mt-0.5" /> : <XCircle size={16} className="text-red-500 flex-shrink-0 mt-0.5" />}
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-200 leading-snug">{a.question.question}</p>
                </div>
                {!a.correct && (
                  <p className="text-xs text-slate-600 dark:text-slate-400 ml-6">
                    <span className="font-semibold">Correct: </span>{a.question.options[a.question.correct]}
                  </p>
                )}
                <p className="text-xs text-slate-500 dark:text-slate-400 ml-6 mt-1 italic">{a.question.explanation}</p>
              </div>
            ))}
          </div>

          <div className="flex gap-3 mt-6">
            <button
              onClick={handleRestart}
              className="flex-1 h-12 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-center gap-2 text-slate-700 dark:text-slate-300 font-semibold active:scale-95 transition-transform"
            >
              <RotateCcw size={16} />
              Retry Quiz
            </button>
            <button
              onClick={onBack}
              className={`flex-1 h-12 rounded-xl bg-gradient-to-r ${topic.color} text-white font-semibold active:scale-95 transition-transform`}
            >
              Done
            </button>
          </div>
          <div className="h-4" />
        </div>
      </div>
    );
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
          <h1 className="text-base font-bold">Quiz: {topic.title}</h1>
          <span className="text-white/70 text-sm">{currentIdx + 1}/{questions.length}</span>
        </div>
        <div className="w-full bg-white/20 rounded-full h-2">
          <div className="bg-white h-2 rounded-full transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-5">
        {/* Question */}
        <div className="mb-6">
          <p className="text-base font-semibold text-slate-900 dark:text-slate-100 leading-snug">{current.question}</p>
        </div>

        {/* Options */}
        <div className="space-y-3 mb-6">
          {current.options.map((option, idx) => {
            let style = "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200";
            if (answerState !== "unanswered") {
              if (idx === current.correct) {
                style = "bg-green-50 dark:bg-green-950/30 border-green-400 text-green-800 dark:text-green-300";
              } else if (idx === selected && selected !== current.correct) {
                style = "bg-red-50 dark:bg-red-950/30 border-red-400 text-red-800 dark:text-red-300";
              } else {
                style = "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400 dark:text-slate-500";
              }
            }

            return (
              <button
                key={idx}
                onClick={() => handleSelect(idx)}
                disabled={answerState !== "unanswered"}
                className={`w-full text-left border-2 rounded-xl p-4 transition-all active:scale-98 ${style} ${answerState === "unanswered" ? "hover:border-indigo-300 active:scale-95" : ""}`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold ${answerState !== "unanswered" && idx === current.correct ? 'bg-green-500 text-white' : answerState !== "unanswered" && idx === selected ? 'bg-red-400 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-500'}`}>
                    {String.fromCharCode(65 + idx)}
                  </div>
                  <span className="text-sm leading-snug">{option}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Explanation */}
        {answerState !== "unanswered" && (
          <div className={`rounded-xl p-4 border mb-4 ${answerState === "correct" ? 'bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800' : 'bg-orange-50 dark:bg-orange-950/20 border-orange-200 dark:border-orange-800'}`}>
            <div className="flex items-center gap-2 mb-2">
              {answerState === "correct" ? (
                <CheckCircle size={16} className="text-green-600" />
              ) : (
                <XCircle size={16} className="text-orange-500" />
              )}
              <span className="font-semibold text-sm text-slate-800 dark:text-slate-200">
                {answerState === "correct" ? "Correct!" : "Not quite"}
              </span>
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{current.explanation}</p>
          </div>
        )}
      </div>

      {/* Next button */}
      {answerState !== "unanswered" && (
        <div className="px-4 pb-6 pt-3 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900">
          <button
            onClick={handleNext}
            className={`w-full h-12 rounded-xl bg-gradient-to-r ${topic.color} text-white font-semibold flex items-center justify-center gap-2 active:scale-95 transition-transform`}
          >
            {currentIdx + 1 >= questions.length ? "See Results" : "Next Question"}
            <ChevronRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
}
