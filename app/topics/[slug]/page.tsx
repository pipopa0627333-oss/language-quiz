import Link from "next/link";
import { notFound } from "next/navigation";
import Quiz from "../../../components/Quiz";
import { TOPICS } from "../../../lib/topics";
 
type Props = {
  params: Promise<{ slug: string }>;
};
 
export function generateStaticParams() {
  return TOPICS.map((topic) => ({ slug: topic.slug }));
}
 
export default async function TopicPage({ params }: Props) {
  const { slug } = await params;
  const topic = TOPICS.find((t) => t.slug === slug);
 
  if (!topic) {
    notFound();
  }
 
  return (
    <main className="mx-auto max-w-3xl space-y-8 p-8">
      <Link href="/" className="text-sm text-blue-600 hover:underline">
        ← 一覧へ戻る
      </Link>
 
      <header className="space-y-2">
        <p className="text-sm text-blue-700">{topic.category}</p>
        <h1 className="text-3xl font-bold">{topic.name}</h1>
        <p className="text-gray-600">{topic.tagline}</p>
      </header>
 
      <section className="space-y-2">
        <h2 className="text-xl font-semibold">ひとことで言うと</h2>
        <p className="leading-relaxed">{topic.summary}</p>
      </section>
 
      <section className="space-y-2">
        <h2 className="text-xl font-semibold">ポイント</h2>
        <ul className="list-disc space-y-1 pl-5">
          {topic.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </section>
 
      <section className="space-y-2">
        <h2 className="text-xl font-semibold">このポートフォリオでの使いどころ</h2>
        <p className="rounded bg-blue-50 p-4 text-sm leading-relaxed">
          {topic.inThisApp}
        </p>
      </section>
 
      {topic.table && (
        <section className="space-y-2">
          <h2 className="text-xl font-semibold">違いを比べる</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-gray-100">
                  {topic.table.headers.map((header) => (
                    <th key={header} className="border border-gray-300 p-2">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {topic.table.rows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, i) => (
                      <td
                        key={i}
                        className={`border border-gray-300 p-2 ${
                          i === 0 ? "font-bold" : ""
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
 
      <section className="space-y-2">
        <h2 className="text-xl font-semibold">用語</h2>
        <dl className="space-y-2">
          {topic.terms.map((term) => (
            <div
              key={term.word}
              className="rounded border border-gray-200 p-3"
            >
              <dt className="font-bold">{term.word}</dt>
              <dd className="text-sm text-gray-700">{term.meaning}</dd>
            </div>
          ))}
        </dl>
      </section>
 
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">クイズ</h2>
        <Quiz slug={topic.slug} quizzes={topic.quizzes} />
      </section>
    </main>
  );
}
