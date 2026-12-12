import type { Language } from "./types";
import { JAVA_QUIZZES } from "./quizzes/java";
import { CSHARP_QUIZZES } from "./quizzes/csharp";
import { PYTHON_QUIZZES } from "./quizzes/python";
import { JAVASCRIPT_QUIZZES } from "./quizzes/javascript";
import { TYPESCRIPT_QUIZZES } from "./quizzes/typescript";
 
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
    quizzes: JAVA_QUIZZES,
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
    quizzes: CSHARP_QUIZZES,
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
    quizzes: PYTHON_QUIZZES,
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
    quizzes: JAVASCRIPT_QUIZZES,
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
    quizzes: TYPESCRIPT_QUIZZES,
  },
];
