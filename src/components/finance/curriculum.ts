export interface Lesson {
  id: string;
  title: string;
  duration: number;
  content: string[];
  keyPoints: string[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
}

export interface Topic {
  id: string;
  title: string;
  emoji: string;
  color: string;
  bgGradient: string;
  description: string;
  cfaWeight: string;
  lessons: Lesson[];
  quiz: QuizQuestion[];
  flashcards: Flashcard[];
}

import { ethicsTopic } from "./topics/ethics";
import { quantTopic } from "./topics/quant";
import { economicsTopic } from "./topics/economics";
import { fsaTopic } from "./topics/fsa";
import { equityTopic } from "./topics/equity";
import { fixedIncomeTopic } from "./topics/fixed-income";
import { derivativesTopic } from "./topics/derivatives";
import { alternativesTopic } from "./topics/alternatives";
import { portfolioTopic } from "./topics/portfolio";
import { corporateFinanceTopic } from "./topics/corporate-finance";

export const topics: Topic[] = [
  ethicsTopic,
  quantTopic,
  economicsTopic,
  fsaTopic,
  equityTopic,
  fixedIncomeTopic,
  derivativesTopic,
  alternativesTopic,
  portfolioTopic,
  corporateFinanceTopic,
];

export function getTopicById(id: string): Topic | undefined {
  return topics.find(t => t.id === id);
}

export function getLessonById(topicId: string, lessonId: string) {
  const topic = getTopicById(topicId);
  return topic?.lessons.find(l => l.id === lessonId);
}
