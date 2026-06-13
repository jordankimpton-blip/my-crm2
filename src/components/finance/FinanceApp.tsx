"use client";

import { useState, useEffect } from "react";
import { topics, getTopicById, getLessonById } from "./curriculum";
import HomeScreen from "./HomeScreen";
import TopicScreen from "./TopicScreen";
import LessonScreen from "./LessonScreen";
import QuizScreen from "./QuizScreen";
import FlashcardScreen from "./FlashcardScreen";
import ProgressScreen from "./ProgressScreen";
import { Home, TrendingUp, BookOpen } from "lucide-react";

type Screen =
  | { type: "home" }
  | { type: "topic"; topicId: string }
  | { type: "lesson"; topicId: string; lessonId: string }
  | { type: "quiz"; topicId: string }
  | { type: "flashcards"; topicId: string }
  | { type: "progress" };

type TopicProgress = {
  lessonsCompleted: string[];
  quizScores: number[];
  flashcardsReviewed: string[];
};

const STORAGE_KEY = "cfa-finance-progress";
const STREAK_KEY = "cfa-finance-streak";

function loadProgress(): Record<string, TopicProgress> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveProgress(progress: Record<string, TopicProgress>) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

function loadStreak(): { streak: number; totalXP: number } {
  if (typeof window === "undefined") return { streak: 1, totalXP: 0 };
  try {
    const raw = localStorage.getItem(STREAK_KEY);
    return raw ? JSON.parse(raw) : { streak: 1, totalXP: 0 };
  } catch {
    return { streak: 1, totalXP: 0 };
  }
}

function saveStreak(data: { streak: number; totalXP: number }) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STREAK_KEY, JSON.stringify(data));
}

export default function FinanceApp() {
  const [screen, setScreen] = useState<Screen>({ type: "home" });
  const [progress, setProgress] = useState<Record<string, TopicProgress>>({});
  const [{ streak, totalXP }, setStreakData] = useState({ streak: 1, totalXP: 0 });
  const [activeTab, setActiveTab] = useState<"learn" | "progress">("learn");

  useEffect(() => {
    setProgress(loadProgress());
    setStreakData(loadStreak());
  }, []);

  function getTopicProgress(topicId: string): TopicProgress {
    return progress[topicId] || { lessonsCompleted: [], quizScores: [], flashcardsReviewed: [] };
  }

  function updateProgress(topicId: string, update: Partial<TopicProgress>) {
    setProgress(prev => {
      const current = prev[topicId] || { lessonsCompleted: [], quizScores: [], flashcardsReviewed: [] };
      const next = { ...current, ...update };
      const newProgress = { ...prev, [topicId]: next };
      saveProgress(newProgress);
      return newProgress;
    });
  }

  function handleLessonComplete(topicId: string, lessonId: string) {
    const p = getTopicProgress(topicId);
    if (!p.lessonsCompleted.includes(lessonId)) {
      updateProgress(topicId, { lessonsCompleted: [...p.lessonsCompleted, lessonId] });
      const newXP = totalXP + 20;
      const newData = { streak, totalXP: newXP };
      setStreakData(newData);
      saveStreak(newData);
    }
    setScreen({ type: "topic", topicId });
  }

  function handleQuizComplete(topicId: string, score: number) {
    const p = getTopicProgress(topicId);
    updateProgress(topicId, { quizScores: [...p.quizScores, score] });
    const xpGained = Math.round(score / 10) * 5;
    const newData = { streak, totalXP: totalXP + xpGained };
    setStreakData(newData);
    saveStreak(newData);
  }

  function handleCardReviewed(topicId: string, cardId: string) {
    const p = getTopicProgress(topicId);
    if (!p.flashcardsReviewed.includes(cardId)) {
      updateProgress(topicId, { flashcardsReviewed: [...p.flashcardsReviewed, cardId] });
      const newData = { streak, totalXP: totalXP + 5 };
      setStreakData(newData);
      saveStreak(newData);
    }
  }

  function renderScreen() {
    if (activeTab === "progress") {
      return (
        <ProgressScreen
          progress={progress}
          streak={streak}
          totalXP={totalXP}
        />
      );
    }

    switch (screen.type) {
      case "home":
        return (
          <HomeScreen
            progress={progress}
            onSelectTopic={(id) => setScreen({ type: "topic", topicId: id })}
            streak={streak}
            totalXP={totalXP}
          />
        );

      case "topic": {
        const topic = getTopicById(screen.topicId);
        if (!topic) return null;
        return (
          <TopicScreen
            topic={topic}
            progress={getTopicProgress(screen.topicId)}
            onBack={() => setScreen({ type: "home" })}
            onStartLesson={(lessonId) => setScreen({ type: "lesson", topicId: screen.topicId, lessonId })}
            onStartQuiz={() => setScreen({ type: "quiz", topicId: screen.topicId })}
            onStartFlashcards={() => setScreen({ type: "flashcards", topicId: screen.topicId })}
          />
        );
      }

      case "lesson": {
        const topic = getTopicById(screen.topicId);
        const lesson = getLessonById(screen.topicId, screen.lessonId);
        if (!topic || !lesson) return null;
        return (
          <LessonScreen
            topic={topic}
            lesson={lesson}
            onBack={() => setScreen({ type: "topic", topicId: screen.topicId })}
            onComplete={(lessonId) => handleLessonComplete(screen.topicId, lessonId)}
            isCompleted={getTopicProgress(screen.topicId).lessonsCompleted.includes(screen.lessonId)}
          />
        );
      }

      case "quiz": {
        const topic = getTopicById(screen.topicId);
        if (!topic) return null;
        return (
          <QuizScreen
            topic={topic}
            onBack={() => setScreen({ type: "topic", topicId: screen.topicId })}
            onComplete={(score) => handleQuizComplete(screen.topicId, score)}
          />
        );
      }

      case "flashcards": {
        const topic = getTopicById(screen.topicId);
        if (!topic) return null;
        return (
          <FlashcardScreen
            topic={topic}
            reviewedIds={getTopicProgress(screen.topicId).flashcardsReviewed}
            onBack={() => setScreen({ type: "topic", topicId: screen.topicId })}
            onReviewed={(cardId) => handleCardReviewed(screen.topicId, cardId)}
          />
        );
      }
    }
  }

  const isDeepScreen = screen.type === "lesson" || screen.type === "quiz" || screen.type === "flashcards";

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center">
      {/* Mobile container */}
      <div className="w-full max-w-sm mx-auto bg-white dark:bg-slate-900 min-h-screen flex flex-col shadow-2xl relative overflow-hidden">
        {/* Screen content */}
        <div className="flex-1 overflow-hidden flex flex-col">
          {renderScreen()}
        </div>

        {/* Bottom navigation — hide on deep screens */}
        {!isDeepScreen && (
          <div className="border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 flex safe-bottom">
            <button
              onClick={() => { setActiveTab("learn"); setScreen({ type: "home" }); }}
              className={`flex-1 flex flex-col items-center py-3 gap-1 transition-colors ${activeTab === "learn" ? "text-indigo-600 dark:text-indigo-400" : "text-slate-400 dark:text-slate-500"}`}
            >
              <BookOpen size={20} />
              <span className="text-xs font-medium">Learn</span>
            </button>
            <button
              onClick={() => setActiveTab("progress")}
              className={`flex-1 flex flex-col items-center py-3 gap-1 transition-colors ${activeTab === "progress" ? "text-indigo-600 dark:text-indigo-400" : "text-slate-400 dark:text-slate-500"}`}
            >
              <TrendingUp size={20} />
              <span className="text-xs font-medium">Progress</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
