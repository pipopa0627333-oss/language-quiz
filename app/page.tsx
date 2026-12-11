import CompareTable from "../components/CompareTable";
import LanguageGrid from "../components/LanguageGrid";
 
export default function Home() {
  return (
	<main className="mx-auto max-w-3xl space-y-10 p-8">
  	<header className="space-y-2">
    	<h1 className="text-3xl font-bold">プログラミング言語を学ぶ</h1>
    	<p className="text-gray-600">
      	Java・C#・Python・JavaScript・TypeScript の特徴を知り、クイズで確かめよう。
    	</p>
  	</header>
 
  	<section className="space-y-3">
    	<h2 className="text-xl font-semibold">言語を選ぶ</h2>
    	<LanguageGrid />
  	</section>
 
  	<section className="space-y-3">
    	<h2 className="text-xl font-semibold">5言語を比べる</h2>
    	<CompareTable />
  	</section>
	</main>
  );
}
