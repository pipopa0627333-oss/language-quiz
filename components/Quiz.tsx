"use client";
 
import { useState } from "react";
import type { QuizItem } from "../lib/types";
import { useProgress } from "../lib/useProgress";
 
type Props = {
  slug: string;
  quizzes: QuizItem[];
};
 
export default function Quiz({ slug, quizzes }: Props) {
  const { progress, saveScore } = useProgress();
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
 
  const quiz = quizzes[index];
  const answered = selected !== null;
 
  const handleSelect = (i: number) => {
	if (answered) return;
	setSelected(i);
	if (i === quiz.answerIndex) {
  	setScore((prev) => prev + 1);
	}
  };
 
  const handleNext = () => {
	if (index + 1 < quizzes.length) {
  	setIndex(index + 1);
  	setSelected(null);
  	return;
	}
	saveScore(slug, score);
	setFinished(true);
  };
 
  const handleRetry = () => {
	setIndex(0);
	setSelected(null);
	setScore(0);
	setFinished(false);
  };
 
  if (finished) {
	return (
  	<div className="space-y-3 rounded-lg border border-gray-300 p-4">
    	<p className="text-lg font-bold">
      	結果：{score} / {quizzes.length} 問正解
    	</p>
    	<p className="text-sm text-gray-500">
      	ベストスコア：{progress[slug] ?? score} / {quizzes.length}
    	</p>
    	<button
      	type="button"
      	onClick={handleRetry}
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
    	第 {index + 1} 問 / {quizzes.length} 問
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
        	{index + 1 < quizzes.length ? "次の問題へ" : "結果を見る"}
      	</button>
    	</div>
  	)}
	</div>
  );
}
