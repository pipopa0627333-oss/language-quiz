"use client";
 
import Link from "next/link";
import { LANGUAGES } from "../lib/languages";
import { useProgress } from "../lib/useProgress";
 
export default function LanguageGrid() {
  const { progress } = useProgress();
 
  return (
	<ul className="grid gap-3 sm:grid-cols-2">
  	{LANGUAGES.map((lang) => {
    	const best = progress[lang.slug];
    	return (
      	<li key={lang.slug}>
        	<Link
          	href={`/languages/${lang.slug}`}
          	className="block rounded-lg border border-gray-300 p-4 hover:bg-gray-50"
        	>
          	<p className="text-lg font-bold">{lang.name}</p>
          	<p className="text-sm text-gray-500">{lang.tagline}</p>
          	<p className="mt-2 text-sm">
            	{best === undefined
              	? "未挑戦"
              	: `ベスト：${best} / ${lang.quizzes.length}`}
          	</p>
        	</Link>
      	</li>
    	);
  	})}
	</ul>
  );
}
