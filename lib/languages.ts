import type { Language } from "./types";
 
export const LANGUAGES: Language[] = [
  {
	slug: "java",
	name: "Java",
	tagline: "業務システムで広く使われる、堅牢な言語",
	typing: "静的型付け",
	runsOn: "コンパイルして JVM（Java仮想マシン）で実行",
	fileExt: ".java",
	usage: ["業務システム", "大規模なバックエンド", "Androidアプリ"],
	points: [
  	"変数の型を必ず書く（静的型付け）",
  	"クラスを中心に作るオブジェクト指向の言語",
  	"JVM があれば OS を問わず動く",
	],
	helloWorld: `public class Main {
	public static void main(String[] args) {
    	System.out.println("Hello World");
	}
}`,
	quizzes: [
  	{
    	question: "Java のプログラムを実行する仕組みはどれ？",
    	options: [
      	"ブラウザがソースコードを直接読む",
      	"JVM 上でバイトコードを実行する",
      	"OS が .java ファイルをそのまま実行する",
      	"データベースが実行する",
    	],
    	answerIndex: 1,
    	explanation:
      	"Java はソースコードをバイトコードに変換し、JVM が実行します。",
  	},
  	{
    	question: "Java で画面に文字を出力する書き方はどれ？",
    	options: [
      	'print("Hello")',
      	'console.log("Hello")',
          'System.out.println("Hello");',
          'Console.WriteLine("Hello");',
    	],
    	answerIndex: 2,
    	explanation:
      	"System.out.println が Java の出力です。他の選択肢は Python、JavaScript、C# の書き方です。",
  	},
  	{
    	question: "Java の型の扱いとして正しいものはどれ？",
    	options: [
      	"型は指定できない",
      	"静的型付けで、変数の型を書く",
      	"実行するときにだけ型が決まる",
      	"型は数値にしか使えない",
    	],
    	answerIndex: 1,
    	explanation:
      	"Java は静的型付けです。たとえば int age = 20; のように型を書きます。",
  	},
	],
  },
  {
	slug: "csharp",
	name: "C#",
	tagline: "Windows・業務システム・ゲーム開発で活躍する言語",
	typing: "静的型付け",
	runsOn: "コンパイルして .NET 上で実行",
	fileExt: ".cs",
	usage: ["業務システム", "Windowsアプリ", "Unity でのゲーム開発", "Web API"],
	points: [
  	"Java とよく似た、静的型付けのオブジェクト指向言語",
  	"Microsoft が開発し、.NET という基盤の上で動く",
  	"ゲームエンジン Unity のスクリプト言語としても使われる",
	],
	helloWorld: `Console.WriteLine("Hello World");`,
	quizzes: [
  	{
    	question: "C# が主に動作する基盤はどれ？",
    	options: [".NET", "JVM", "Node.js", "Django"],
    	answerIndex: 0,
    	explanation: "C# は .NET 上で動きます。JVM は Java の基盤です。",
  	},
  	{
    	question: "C# で画面に文字を出力する書き方はどれ？",
    	options: [
      	'print("Hello")',
      	'console.log("Hello")',
          'System.out.println("Hello");',
          'Console.WriteLine("Hello");',
    	],
    	answerIndex: 3,
    	explanation: "Console.WriteLine が C# の出力です。",
  	},
  	{
    	question: "C# がゲーム開発でよく使われるのは、どのツールのおかげ？",
    	options: ["Unity", "Next.js", "Django", "Spring"],
    	answerIndex: 0,
    	explanation:
      	"ゲームエンジン Unity のスクリプトを C# で書くため、ゲーム開発でも使われます。",
  	},
	],
  },
  {
	slug: "python",
	name: "Python",
	tagline: "AI・データ分析・自動化に強い、読みやすい言語",
	typing: "動的型付け",
	runsOn: "インタープリタが1行ずつ実行",
	fileExt: ".py",
	usage: ["AI・機械学習", "データ分析", "作業の自動化", "Webアプリ"],
	points: [
  	"書き方がシンプルで、初心者が学びやすい",
  	"{} ではなくインデント（字下げ）で処理のまとまりを表す",
  	"変数に型を書かなくてよい（動的型付け）",
	],
	helloWorld: `print("Hello World")`,
	quizzes: [
  	{
    	question: "Python で処理のまとまり（ブロック）を表すものはどれ？",
    	options: ["{ } の波かっこ", "インデント（字下げ）", "begin と end", "; の区切り"],
    	answerIndex: 1,
    	explanation:
      	"Python は字下げでブロックを表すので、字下げの崩れがエラーになります。",
  	},
  	{
    	question: "Python の型の扱いとして正しいものはどれ？",
    	options: [
      	"変数に必ず型を書く",
      	"型を書かなくてよい（動的型付け）",
      	"数値は使えない",
      	"コンパイルのときにすべて決まる",
    	],
    	answerIndex: 1,
    	explanation: "Python は x = 10 のように、型を書かずに変数を作れます。",
  	},
  	{
    	question: "Python で文字列の長さを調べる関数はどれ？",
    	options: ["len()", "length()", "size()", "count()"],
    	answerIndex: 0,
    	explanation: 'len("abc") は 3 を返します。',
  	},
	],
  },
  {
	slug: "javascript",
	name: "JavaScript",
	tagline: "Web ページを動かす、ブラウザの言語",
	typing: "動的型付け",
	runsOn: "ブラウザまたは Node.js が実行",
	fileExt: ".js",
	usage: ["Webサイトの動き", "Webアプリのフロントエンド", "Node.js でのサーバー開発"],
	points: [
  	"ブラウザで直接動く、Web 開発に欠かせない言語",
  	"Node.js を使うと、ブラウザの外（サーバー側）でも動く",
  	"変数に型を書かなくてよい（動的型付け）",
	],
	helloWorld: `console.log("Hello World");`,
	quizzes: [
  	{
    	question: "JavaScript が動く場所として正しいものはどれ？",
    	options: [
      	"ブラウザだけ",
      	"サーバーだけ",
      	"ブラウザと、Node.js などのサーバー側",
      	"データベースの中だけ",
    	],
    	answerIndex: 2,
    	explanation:
      	"ブラウザで動き、Node.js を使えばサーバー側でも動きます。",
  	},
  	{
    	question: "JavaScript の === は何を比べる？",
    	options: [
      	"値だけ",
      	"型だけ",
      	"値と型の両方が同じか",
      	"代入する",
    	],
    	answerIndex: 2,
    	explanation:
      	'=== は型も含めて比べます。"1" === 1 は false になります。',
  	},
  	{
    	question: "あとから再代入できない変数を作る宣言はどれ？",
    	options: ["const", "let", "var", "int"],
    	answerIndex: 0,
    	explanation:
      	"const は再代入できません。let は再代入できます。このアプリのコードでも使っています。",
  	},
	],
  },
  {
	slug: "typescript",
	name: "TypeScript",
	tagline: "JavaScript に「型」を足した言語",
	typing: "静的型付け",
	runsOn: "JavaScript に変換（トランスパイル）して実行",
	fileExt: ".ts",
	usage: ["Webアプリの開発", "大規模なフロントエンド", "Node.js でのサーバー開発"],
	points: [
  	"JavaScript に型を足したもの。書いたコードは最終的に JavaScript になる",
  	"型のミスを、実行する前のコード上で見つけられる",
  	"このポートフォリオの就活管理アプリも TypeScript で作った",
	],
	helloWorld: `const message: string = "Hello World";
console.log(message);`,
	quizzes: [
  	{
    	question: "TypeScript は、最終的に何に変換されて実行される？",
    	options: ["Java", "JavaScript", "Python", "C#"],
    	answerIndex: 1,
    	explanation:
      	"TypeScript は JavaScript に変換され、ブラウザや Node.js が実行します。",
  	},
  	{
    	question: 'let age: number = "20"; と書くとどうなる？',
    	options: [
      	"そのまま動く",
      	"数値に自動で変わる",
      	"型が合わないので、エラーになる",
      	"何も表示されない",
    	],
    	answerIndex: 2,
    	explanation:
      	"number 型に文字列は入れられません。VS Code の赤線で、実行前に気づけます。",
  	},
  	{
    	question: "string | null という書き方は何を表す？",
    	options: [
      	"文字列と null の足し算",
      	"文字列か null のどちらか（ユニオン型）",
      	"文字列だけ",
      	"null だけ",
    	],
    	answerIndex: 1,
    	explanation:
      	"| は「どちらか」を表すユニオン型です。前回の Filter 型（\"すべて\" | Status）でも使いました。",
  	},
	],
  },
];
