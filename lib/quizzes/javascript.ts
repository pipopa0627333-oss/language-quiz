import type { QuizItem } from "../types";
 
export const JAVASCRIPT_QUIZZES: QuizItem[] = [
  {
    question: "JavaScript が動く場所として正しいものはどれ？",
    options: [
      "ブラウザだけ",
      "サーバーだけ",
      "ブラウザと、Node.js などのサーバー側",
      "データベースの中だけ",
    ],
    answerIndex: 2,
    explanation: "ブラウザで動き、Node.js を使えばサーバー側でも動きます。",
  },
  {
    question: "JavaScript の === は何を比べる？",
    options: ["値だけ", "型だけ", "値と型の両方が同じか", "代入する"],
    answerIndex: 2,
    explanation: '=== は型も含めて比べます。"1" === 1 は false になります。',
  },
  {
    question: "あとから再代入できない変数を作る宣言はどれ？",
    options: ["const", "let", "var", "int"],
    answerIndex: 0,
    explanation:
      "const は再代入できません。let は再代入できます。このアプリのコードでも使っています。",
  },
  {
    question: "[1, 2, 3].map((x) => x * 2) の結果はどれ？",
    options: ["[1, 2, 3]", "[2, 4, 6]", "6", "[1, 4, 9]"],
    answerIndex: 1,
    explanation:
      "map は、配列の全要素に同じ処理をして、新しい配列を返します。元の配列は変わりません。",
  },
  {
    question: "アロー関数の正しい書き方はどれ？",
    options: [
      "(a, b) => a + b",
      "function => (a, b)",
      "a, b -> a + b",
      "lambda a, b: a + b",
    ],
    answerIndex: 0,
    explanation:
      "=> を使うのがアロー関数です。-> は Java、lambda は Python の書き方です。",
  },
  {
    question: "typeof null の結果はどれ？",
    options: ['"null"', '"object"', '"undefined"', '"number"'],
    answerIndex: 1,
    explanation:
      '"object" になります。JavaScript の昔からある仕様（バグ）で、そのまま残っています。',
  },
  {
    question: "let x; と書いただけで、値を代入していない x を表示すると何になる？",
    options: ["null", "0", "undefined", "エラーで止まる"],
    answerIndex: 2,
    explanation: "値を入れていない変数は undefined になります。",
  },
  {
    question: "変数を埋め込める文字列（テンプレートリテラル）の書き方はどれ？",
    options: [
      '"Hello ${name}"',
      "'Hello {name}'",
      "`Hello ${name}`",
      'f"Hello {name}"',
    ],
    answerIndex: 2,
    explanation:
      "バッククォート（`）で囲み、${ } の中に変数を書きます。ふつうの引用符では埋め込めません。",
  },
  {
    question: "async を付けた関数は、何を返す？",
    options: ["Promise", "string", "void", "Array"],
    answerIndex: 0,
    explanation:
      "async 関数は、常に Promise を返します。await で、その結果を待てます。",
  },
  {
    question: "オブジェクトを JSON の文字列に変換する関数はどれ？",
    options: ["JSON.parse", "JSON.stringify", "JSON.toString", "JSON.convert"],
    answerIndex: 1,
    explanation:
      "JSON.stringify で文字列に、JSON.parse で元に戻します。localStorage への保存でも使いました。",
  },
];
