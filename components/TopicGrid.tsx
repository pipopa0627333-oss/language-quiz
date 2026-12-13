"use client";
 
import Link from "next/link";
import { TOPICS } from "../lib/topics";
import { useProgress } from "../lib/useProgress";
import type { TopicCategory } from "../lib/types";
 
type Props = {
  category: TopicCategory;
};
 
export default function TopicGrid({ category }: Props) {
  const { progress } = useProgress();
  const topics = TOPICS.filter((topic) => topic.category === category);
 
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {topics.map((topic) => {
        const best = progress[topic.slug];
        return (
          <li key={topic.slug}>
            <Link
              href={`/topics/${topic.slug}`}
              className="block rounded-lg border border-gray-300 p-4 hover:bg-gray-50"
            >
              <p className="text-lg font-bold">{topic.name}</p>
              <p className="text-sm text-gray-500">{topic.tagline}</p>
              <p className="mt-2 text-sm">
                {best === undefined ? "未挑戦" : `ベスト：${best}%`}
                <span className="text-gray-500">
                  　／　全{topic.quizzes.length}問
                </span>
              </p>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
