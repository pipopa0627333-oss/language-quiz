import { LANGUAGES } from "../lib/languages";
 
export default function CompareTable() {
  return (
	<div className="overflow-x-auto">
  	<table className="w-full min-w-[32rem] border-collapse text-left text-sm">
    	<thead>
      	<tr className="bg-gray-100">
        	<th className="border border-gray-300 p-2">言語</th>
        	<th className="border border-gray-300 p-2">型</th>
        	<th className="border border-gray-300 p-2">実行の仕組み</th>
        	<th className="border border-gray-300 p-2">主な用途</th>
      	</tr>
    	</thead>
    	<tbody>
      	{LANGUAGES.map((lang) => (
        	<tr key={lang.slug}>
          	<td className="border border-gray-300 p-2 font-bold">
            	{lang.name}
          	</td>
          	<td className="border border-gray-300 p-2">{lang.typing}</td>
          	<td className="border border-gray-300 p-2">{lang.runsOn}</td>
          	<td className="border border-gray-300 p-2">
            	{lang.usage.join("・")}
          	</td>
        	</tr>
      	))}
    	</tbody>
  	</table>
	</div>
  );
}
