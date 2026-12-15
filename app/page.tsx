import Link from "next/link";
import PageShell from "../components/PageShell";
import { CATEGORIES } from "../lib/decor";
 
export default function Home() {
  return (
    <PageShell>
      <header className="space-y-3 pt-6 text-center">
        <p className="text-6xl">🍊</p>
        <h1 className="text-3xl font-bold text-orange-600">
          ITをたのしく学ぼう
        </h1>
        <p className="text-stone-600">まずは、学びたいジャンルを選んでね</p>
      </header>
 
      <ul className="space-y-4">
        {CATEGORIES.map((category) => (
          <li key={category.id}>
            <Link
              href={`/study/${category.id}`}
              className="flex items-center gap-4 rounded-3xl border-2 border-orange-300 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:bg-orange-100 hover:shadow-md"
            >
              <span className="text-5xl">{category.emoji}</span>
              <span>
                <span className="block text-xl font-bold text-orange-700">
                  {category.title}
                </span>
                <span className="block text-sm font-medium text-orange-500">
                  {category.subtitle}
                </span>
                <span className="mt-1 block text-sm text-stone-600">
                  {category.description}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
