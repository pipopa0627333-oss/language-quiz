import CompareTable from "../components/CompareTable";
import LanguageGrid from "../components/LanguageGrid";
import TopicGrid from "../components/TopicGrid";
 
export default function Home() {
  return (
    <main className="mx-auto max-w-3xl space-y-10 p-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold">プログラミングと IT の基礎を学ぶ</h1>
        <p className="text-gray-600">
          開発言語、開発で使うツール、IT の基礎知識を、解説とクイズで学べます。
        </p>
      </header>
 
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">開発言語を学ぶ</h2>
        <LanguageGrid />
      </section>
 
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">開発ツールを学ぶ</h2>
        <TopicGrid category="ツール" />
      </section>
 
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">IT の基礎を学ぶ</h2>
        <TopicGrid category="IT基礎" />
      </section>
 
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">5言語を比べる</h2>
        <CompareTable />
      </section>
    </main>
  );
}
