import Link from "next/link";
import { notFound } from "next/navigation";
import CompareTable from "../../../components/CompareTable";
import PageShell from "../../../components/PageShell";
import SubjectGrid, { type SubjectCard } from "../../../components/SubjectGrid";
import { CATEGORIES, emojiOf, type StudyCategory } from "../../../lib/decor";
import { LANGUAGES } from "../../../lib/languages";
import { TOPICS } from "../../../lib/topics";
 
type Props = {
  params: Promise<{ category: string }>;
};
 
export function generateStaticParams() {
  return CATEGORIES.map((category) => ({ category: category.id }));
}
 
function cardsOf(category: StudyCategory): SubjectCard[] {
  if (category === "code") {
    return LANGUAGES.map((lang) => ({
      slug: lang.slug,
      href: `/languages/${lang.slug}`,
      emoji: emojiOf(lang.slug),
      name: lang.name,
      tagline: lang.tagline,
      quizCount: lang.quizzes.length,
    }));
  }
 
  const topicCategory = category === "app" ? "ツール" : "IT基礎";
  return TOPICS.filter((topic) => topic.category === topicCategory).map(
    (topic) => ({
      slug: topic.slug,
      href: `/topics/${topic.slug}`,
      emoji: emojiOf(topic.slug),
      name: topic.name,
      tagline: topic.tagline,
      quizCount: topic.quizzes.length,
    })
  );
}
 
export default async function StudyPage({ params }: Props) {
  const { category } = await params;
  const info = CATEGORIES.find((c) => c.id === category);
 
  if (!info) {
    notFound();
  }
 
  return (
    <PageShell>
      <Link href="/" className="text-sm font-medium text-orange-600 hover:underline">
        ← トップにもどる
      </Link>
 
      <header className="space-y-2 text-center">
        <p className="text-6xl">{info.emoji}</p>
        <h1 className="text-3xl font-bold text-orange-600">{info.title}</h1>
        <p className="text-stone-600">{info.description}</p>
        <p className="text-sm font-medium text-orange-500">
          気になるものを選んでね 👇
        </p>
      </header>
 
      <SubjectGrid cards={cardsOf(info.id)} />
 
      {info.id === "code" && (
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-orange-700">🔍 5言語を比べてみよう</h2>
          <CompareTable />
        </section>
      )}
    </PageShell>
  );
}
