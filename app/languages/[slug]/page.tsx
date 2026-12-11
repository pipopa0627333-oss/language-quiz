import Link from "next/link";
import { notFound } from "next/navigation";
import Quiz from "../../../components/Quiz";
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
	<main className="mx-auto max-w-3xl space-y-8 p-8">
  	<Link href="/" className="text-sm text-blue-600 hover:underline">
    	← 言語一覧へ戻る
  	</Link>
 
  	<header className="space-y-2">
    	<h1 className="text-3xl font-bold">{language.name}</h1>
    	<p className="text-gray-600">{language.tagline}</p>
    	<p className="text-sm text-gray-500">
      	{language.typing}　／　拡張子：{language.fileExt}
    	</p>
  	</header>
 
  	<section className="space-y-2">
    	<h2 className="text-xl font-semibold">特徴</h2>
    	<ul className="list-disc space-y-1 pl-5">
      	{language.points.map((point) => (
        	<li key={point}>{point}</li>
      	))}
    	</ul>
  	</section>
 
  	<section className="space-y-2">
    	<h2 className="text-xl font-semibold">主な用途</h2>
    	<ul className="flex flex-wrap gap-2">
      	{language.usage.map((u) => (
        	<li
          	key={u}
          	className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-800"
        	>
          	{u}
        	</li>
      	))}
    	</ul>
  	</section>
 
  	<section className="space-y-2">
    	<h2 className="text-xl font-semibold">Hello World</h2>
    	<pre className="overflow-x-auto rounded bg-gray-900 p-4 text-sm text-gray-100">
          <code>{language.helloWorld}</code>
    	</pre>
  	</section>
 
  	<section className="space-y-3">
    	<h2 className="text-xl font-semibold">クイズ</h2>
    	<Quiz slug={language.slug} quizzes={language.quizzes} />
  	</section>
	</main>
  );
}
