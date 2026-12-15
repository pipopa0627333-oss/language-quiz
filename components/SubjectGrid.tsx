"use client";
 
import Link from "next/link";
import { useProgress } from "../lib/useProgress";
 
export type SubjectCard = {
  slug: string;
  href: string;
  emoji: string;
  name: string;
  tagline: string;
  quizCount: number;
};
 
type Props = {
  cards: SubjectCard[];
};
 
export default function SubjectGrid({ cards }: Props) {
  const { progress } = useProgress();
 
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {cards.map((card) => {
        const best = progress[card.slug];
        return (
          <li key={card.slug}>
            <Link
              href={card.href}
              className="block h-full rounded-3xl border-2 border-orange-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-orange-400 hover:shadow-md"
            >
              <p className="text-4xl">{card.emoji}</p>
              <p className="mt-2 text-lg font-bold text-orange-700">{card.name}</p>
              <p className="mt-1 text-sm text-stone-600">{card.tagline}</p>
              <p className="mt-3 flex flex-wrap gap-2 text-xs font-medium">
                <span className="rounded-full bg-orange-100 px-3 py-1 text-orange-700">
                  全{card.quizCount}問
                </span>
                <span className="rounded-full bg-amber-100 px-3 py-1 text-amber-800">
                  {best === undefined ? "まだ挑戦してないよ" : `ベスト ${best}%`}
                </span>
              </p>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
