"use client";
 
import { useState } from "react";
import type { QuizItem } from "../lib/types";
import { useProgress } from "../lib/useProgress";
 
type Props = {
  slug: string;
  quizzes: QuizItem[];
};
 
function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
 
export default function Quiz({ slug, quizzes }: Props) {
  const { progress, saveScore } = useProgress();
  const [questions, setQuestions] = useState<QuizItem[] | null>(null);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
 
  const counts = [5, 10, 20].filter((n) => n < quizzes.length);
  counts.push(quizzes.length);
 
  const handleStart = (count: number) => {
    setQuestions(shuffle(quizzes).slice(0, count));
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };
 
  if (questions === null) {
    return (
      <div className="space-y-3 rounded-lg border border-gray-300 p-4">
        <p className="font-bold">何問に挑戦する？（全{quizzes.length}問から出題）</p>
        <div className="flex flex-wrap gap-2">
          {counts.map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => handleStart(n)}
              className="rounded bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
            >
              {n}問
            </button>
          ))}
        </div>
        <p className="text-sm text-gray-500">
          出題される問題と順番は、毎回ランダムです。
        </p>
      </div>
    );
  }
 
  const total = questions.length;
  const quiz = questions[index];
  const answered = selected !== null;
  const percent = Math.round((score / total) * 100);
 
  const handleSelect = (i: number) => {
    if (answered) return;
    setSelected(i);
    if (i === quiz.answerIndex) {
      setScore((prev) => prev + 1);
    }
  };
 
  const handleNext = () => {
    if (index + 1 < total) {
      setIndex(index + 1);
      setSelected(null);
      return;
    }
    saveScore(slug, percent);
    setFinished(true);
  };
 
  if (finished) {
    return (
      <div className="space-y-3 rounded-lg border border-gray-300 p-4">
        <p className="text-lg font-bold">
          結果：{score} / {total} 問正解（{percent}%）
        </p>
        <p className="text-sm text-gray-500">
          ベストスコア：{Math.max(progress[slug] ?? 0, percent)}%
        </p>
        <button
          type="button"
          onClick={() => setQuestions(null)}
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          もう一度挑戦する
        </button>
      </div>
    );
  }
 
  return (
    <div className="space-y-4 rounded-lg border border-gray-300 p-4">
      <p className="text-sm text-gray-500">
        第 {index + 1} 問 / {total} 問
      </p>
      <p className="font-bold">{quiz.question}</p>
 
      <ul className="space-y-2">
        {quiz.options.map((option, i) => {
          let style = "border-gray-300 hover:bg-gray-50";
          if (answered && i === quiz.answerIndex) {
            style = "border-green-500 bg-green-50";
          } else if (answered && i === selected) {
            style = "border-red-500 bg-red-50";
          }
          return (
            <li key={i}>
              <button
                type="button"
                onClick={() => handleSelect(i)}
                disabled={answered}
                className={`w-full rounded border p-3 text-left text-sm ${style}`}
              >
                {option}
              </button>
            </li>
          );
        })}
      </ul>
 
      {answered && (
        <div className="space-y-3">
          <p className="rounded bg-gray-50 p-3 text-sm">
            {selected === quiz.answerIndex ? "正解！" : "不正解。"}
            {quiz.explanation}
          </p>
          <button
            type="button"
            onClick={handleNext}
            className="rounded bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
          >
            {index + 1 < total ? "次の問題へ" : "結果を見る"}
          </button>
        </div>
      )}
    </div>
  );
}
