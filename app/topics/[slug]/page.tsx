import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell from "../../../components/PageShell";
import Quiz from "../../../components/Quiz";
import { emojiOf } from "../../../lib/decor";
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
 
  const isTool = topic.category === "ツール";
  const backHref = isTool ? "/study/app" : "/study/it";
  const backLabel = isTool ? "アプリ勉強" : "IT用語勉強";
 
  return (
    <PageShell>
      <Link
        href={backHref}
        className="text-sm font-medium text-orange-600 hover:underline"
      >
        ← {backLabel}にもどる
      </Link>
 
      <header className="space-y-2 text-center">
        <p className="text-6xl">{emojiOf(topic.slug)}</p>
        <h1 className="text-3xl font-bold text-orange-600">{topic.name}</h1>
        <p className="text-stone-600">{topic.tagline}</p>
      </header>
 
      <section className="space-y-3 rounded-3xl border-2 border-orange-100 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-bold text-orange-700">📖 概要</h2>
        <p className="text-sm leading-relaxed">{topic.summary}</p>
        <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed">
          {topic.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </section>
 
      <Quiz slug={topic.slug} quizzes={topic.quizzes} />
 
      <details className="rounded-3xl border-2 border-orange-100 bg-white p-5 shadow-sm">
        <summary className="cursor-pointer text-lg font-bold text-orange-700">
          📚 くわしい解説（使いどころ・用語）
        </summary>
        <div className="mt-4 space-y-5">
          <div className="space-y-2">
            <h3 className="font-bold">このポートフォリオでの使いどころ</h3>
            <p className="rounded-2xl bg-orange-50 p-4 text-sm leading-relaxed">
              {topic.inThisApp}
            </p>
          </div>
 
          {topic.table && (
            <div className="space-y-2">
              <h3 className="font-bold">違いを比べる</h3>
              <div className="overflow-x-auto rounded-2xl border-2 border-orange-200">
                <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-orange-100 text-orange-800">
                      {topic.table.headers.map((header) => (
                        <th
                          key={header}
                          className="border border-orange-200 p-2"
                        >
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
                            className={`border border-orange-200 p-2 ${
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
            </div>
          )}
 
          <div className="space-y-2">
            <h3 className="font-bold">用語</h3>
            <dl className="space-y-2">
              {topic.terms.map((term) => (
                <div key={term.word} className="rounded-2xl bg-orange-50 p-3">
                  <dt className="font-bold text-orange-800">{term.word}</dt>
                  <dd className="text-sm text-stone-700">{term.meaning}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </details>
    </PageShell>
  );
}
