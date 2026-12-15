import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell from "../../../components/PageShell";
import Quiz from "../../../components/Quiz";
import { emojiOf } from "../../../lib/decor";
import { LANGUAGES } from "../../../lib/languages";
 
type Props = {
  params: Promise<{ slug: string }>;
};
 
export function generateStaticParams() {
  return LANGUAGES.map((lang) => ({ slug: lang.slug }));
}
 
export default async function LanguagePage({ params }: Props) {
  const { slug } = await params;
  const language = LANGUAGES.find((lang) => lang.slug === slug);
 
  if (!language) {
    notFound();
  }
 
  return (
    <PageShell>
      <Link
        href="/study/code"
        className="text-sm font-medium text-orange-600 hover:underline"
      >
        ← コード勉強にもどる
      </Link>
 
      <header className="space-y-2 text-center">
        <p className="text-6xl">{emojiOf(language.slug)}</p>
        <h1 className="text-3xl font-bold text-orange-600">{language.name}</h1>
        <p className="text-stone-600">{language.tagline}</p>
      </header>
 
      <section className="space-y-3 rounded-3xl border-2 border-orange-100 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-bold text-orange-700">📖 概要</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm leading-relaxed">
          {language.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <p className="text-xs text-stone-500">
          {language.typing}　／　拡張子：{language.fileExt}
        </p>
      </section>
 
      <Quiz slug={language.slug} quizzes={language.quizzes} />
 
      <details className="rounded-3xl border-2 border-orange-100 bg-white p-5 shadow-sm">
        <summary className="cursor-pointer text-lg font-bold text-orange-700">
          📚 もっと知りたい人へ（主な用途・Hello World）
        </summary>
        <div className="mt-4 space-y-5">
          <div className="space-y-2">
            <h3 className="font-bold">主な用途</h3>
            <ul className="flex flex-wrap gap-2">
              {language.usage.map((u) => (
                <li
                  key={u}
                  className="rounded-full bg-orange-100 px-3 py-1 text-sm text-orange-800"
                >
                  {u}
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-2">
            <h3 className="font-bold">Hello World</h3>
            <pre className="overflow-x-auto rounded-2xl bg-stone-900 p-4 text-sm text-orange-100">
              <code>{language.helloWorld}</code>
            </pre>
          </div>
        </div>
      </details>
    </PageShell>
  );
}
