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
 
const CARD = "space-y-4 rounded-3xl border-2 border-orange-200 bg-white p-5 shadow-sm";
 
export default function Quiz({ slug, quizzes }: Props) {
  const { progress, saveScore } = useProgress();
  const [questions, setQuestions] = useState<QuizItem[] | null>(null);
  const [count, setCount] = useState<number | null>(null);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
 
  const counts = [5, 10, 20].filter((n) => n < quizzes.length);
  counts.push(quizzes.length);
  const selectedCount = count ?? counts[0];
 
  const handleStart = () => {
    setQuestions(shuffle(quizzes).slice(0, selectedCount));
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };
 
  if (questions === null) {
    return (
      <div className={CARD}>
        <p className="text-lg font-bold text-orange-700">🎯 クイズに挑戦！</p>
        <p className="text-sm leading-relaxed text-stone-600">
          全{quizzes.length}問の中から、ランダムに出題するよ。
          答えたあとは、正解でも不正解でも、解説が出るから安心してね。
        </p>
 
        <div className="space-y-2">
          <p className="text-sm font-bold">何問にする？</p>
          <div className="flex flex-wrap gap-2">
            {counts.map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setCount(n)}
                aria-pressed={n === selectedCount}
                className={`rounded-full border-2 px-5 py-2 text-sm font-bold transition ${
                  n === selectedCount
                    ? "border-orange-500 bg-orange-500 text-white"
                    : "border-orange-300 bg-white text-orange-700 hover:bg-orange-100"
                }`}
              >
                {n}問
              </button>
            ))}
          </div>
        </div>
 
        <button
          type="button"
          onClick={handleStart}
          className="w-full rounded-full bg-orange-500 px-6 py-3 text-lg font-bold text-white shadow transition hover:bg-orange-600"
        >
          🚀 スタート！
        </button>
      </div>
    );
  }
 
  const total = questions.length;
  const quiz = questions[index];
  const answered = selected !== null;
  const isCorrect = selected === quiz.answerIndex;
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
    const message =
      percent >= 80
        ? "🏆 すごい！ばっちりだね！"
        : percent >= 50
          ? "👍 いい調子！もう少しで満点だよ"
          : "🌱 だいじょうぶ！解説を読んで、もう一回やってみよう";
    return (
      <div className={CARD}>
        <p className="text-lg font-bold text-orange-700">{message}</p>
        <p className="text-2xl font-bold">
          {score} / {total} 問正解（{percent}%）
        </p>
        <p className="text-sm text-stone-500">
          ベストスコア：{Math.max(progress[slug] ?? 0, percent)}%
        </p>
        <button
          type="button"
          onClick={() => setQuestions(null)}
          className="w-full rounded-full bg-orange-500 px-6 py-3 font-bold text-white shadow transition hover:bg-orange-600"
        >
          🔁 もう一度挑戦する
        </button>
      </div>
    );
  }
 
  return (
    <div className={CARD}>
      <div className="space-y-1">
        <p className="text-sm font-medium text-orange-600">
          第 {index + 1} 問 / {total} 問
        </p>
        <div className="h-2 rounded-full bg-orange-100">
          <div
            className="h-2 rounded-full bg-orange-500 transition-all"
            style={{ width: `${((index + (answered ? 1 : 0)) / total) * 100}%` }}
          />
        </div>
      </div>
 
      <p className="text-lg font-bold leading-relaxed">{quiz.question}</p>
 
      <ul className="space-y-2">
        {quiz.options.map((option, i) => {
          let style = "border-orange-200 bg-white hover:bg-orange-50";
          if (answered && i === quiz.answerIndex) {
            style = "border-green-500 bg-green-50";
          } else if (answered && i === selected) {
            style = "border-red-400 bg-red-50";
          }
          return (
            <li key={i}>
              <button
                type="button"
                onClick={() => handleSelect(i)}
                disabled={answered}
                className={`w-full rounded-2xl border-2 p-3 text-left text-sm ${style}`}
              >
                {option}
              </button>
            </li>
          );
        })}
      </ul>
 
      {answered && (
        <div className="space-y-3">
          <div
            className={`space-y-2 rounded-2xl p-4 text-sm ${
              isCorrect ? "bg-green-50" : "bg-amber-50"
            }`}
          >
            <p className="text-base font-bold">
              {isCorrect ? "🎉 正解！" : "💡 おしい！"}
            </p>
            <p className="text-xs font-bold text-orange-700">📖 解説</p>
            <p className="leading-relaxed">{quiz.explanation}</p>
          </div>
          <button
            type="button"
            onClick={handleNext}
            className="w-full rounded-full bg-orange-500 px-6 py-3 font-bold text-white shadow transition hover:bg-orange-600"
          >
            {index + 1 < total ? "次の問題へ ➡️" : "結果を見る 🎊"}
          </button>
        </div>
      )}
    </div>
  );
}
