import type { QuizItem } from "../types";
 
export const CSHARP_QUIZZES: QuizItem[] = [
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
  {
    question: "右辺の値から型を推論して、変数を宣言するキーワードはどれ？",
    options: ["let", "var", "def", "dim"],
    answerIndex: 1,
    explanation:
      "var x = 10; と書くと、x は int として扱われます。型を書かなくても、静的型付けのままです。",
  },
  {
    question: 'name = "Taro" のとき、文字列に変数を埋め込む C# の書き方はどれ？',
    options: [
      'f"Hello {name}"',
      '$"Hello {name}"',
      '"Hello %name"',
      '"Hello #{name}"',
    ],
    answerIndex: 1,
    explanation:
      '先頭に $ を付けた $"..." で、{ } の中に変数を埋め込めます。f"..." は Python の書き方です。',
  },
  {
    question: "要素を後から追加できる、可変長のコレクションはどれ？",
    options: ["int[]（配列）", "List<int>", "string", "enum"],
    answerIndex: 1,
    explanation:
      "List<int> は Add で要素を追加できます。配列は、作った後で長さを変えられません。",
  },
  {
    question: "他の名前空間のクラスを使えるようにするキーワードはどれ？",
    options: ["using", "import", "include", "require"],
    answerIndex: 0,
    explanation:
      "using System; のように書きます。import は Java や Python、include は C、require は Node.js の書き方です。",
  },
  {
    question: "LINQ の Where は何をする？",
    options: [
      "要素を並べ替える",
      "条件に合う要素だけを取り出す",
      "要素をすべて削除する",
      "要素の数を数える",
    ],
    answerIndex: 1,
    explanation:
      "Where は条件に合う要素だけを残します。JavaScript の filter に近い働きです。",
  },
  {
    question: "int? と書くと、何を表す？",
    options: [
      "int の配列",
      "null を代入できる int（null 許容型）",
      "必ず 0 になる int",
      "エラーになる書き方",
    ],
    answerIndex: 1,
    explanation:
      "? を付けると、値がない状態（null）も入れられます。TypeScript の number | null に近い考え方です。",
  },
  {
    question: "非同期処理を書くときに使うキーワードの組み合わせはどれ？",
    options: ["thread と join", "async と await", "begin と end", "try と catch"],
    answerIndex: 1,
    explanation:
      "async を付けたメソッドの中で、await を使って結果を待ちます。JavaScript や TypeScript にも同じ名前があります。",
  },
];
