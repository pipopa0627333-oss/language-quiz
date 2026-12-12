import type { QuizItem } from "../types";
 
export const TYPESCRIPT_QUIZZES: QuizItem[] = [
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
      '| は「どちらか」を表すユニオン型です。前回の Filter 型（"すべて" | Status）でも使いました。',
  },
  {
    question: "オブジェクトの形（型）を定義できるキーワードの組み合わせはどれ？",
    options: ["type と interface", "var と let", "try と catch", "async と await"],
    answerIndex: 0,
    explanation:
      "type Company = { ... } や interface Company { ... } で、データの形を定義します。",
  },
  {
    question: "{ name: string; age?: number } の age? は何を意味する？",
    options: [
      "必ず入れる項目",
      "省略してもよい項目",
      "数値以外も入る項目",
      "削除される項目",
    ],
    answerIndex: 1,
    explanation:
      "? を付けると、その項目は省略できます。就活アプリの notes? と同じ考え方です。",
  },
  {
    question: "文字列の配列を表す型の書き方はどれ？",
    options: ["string[]", "string()", "string<>", "stringArray"],
    answerIndex: 0,
    explanation: "型の後ろに [] を付けると、その型の配列になります。",
  },
  {
    question: "any 型の説明として正しいものはどれ？",
    options: [
      "どんな値でも入るが、型チェックが効かなくなる",
      "数値だけが入る",
      "文字列だけが入る",
      "必ずエラーになる",
    ],
    answerIndex: 0,
    explanation:
      "any を使うと、TypeScript の良さである型チェックが働かなくなります。使いすぎに注意が必要です。",
  },
  {
    question: "e.target.value as Status の as は何をしている？",
    options: [
      "値を別の型に変換する",
      "この値を、その型として扱うと指定する",
      "変数を削除する",
      "非同期で実行する",
    ],
    answerIndex: 1,
    explanation:
      "型を指定するだけで、実行時に値は変換されません。書き間違えると、実行時に問題が出ることがあります。",
  },
  {
    question: 'const STATUSES = ["応募前", "選考中"] as const; の as const の効果はどれ？',
    options: [
      "配列を並べ替える",
      "各要素を、具体的な文字列の型として固定する",
      "配列を空にする",
      "実行を速くする",
    ],
    answerIndex: 1,
    explanation:
      "「この文字列だけ」という型になり、タイプミスを防げます。就活アプリのステータスで使いました。",
  },
  {
    question: "useState<Company[]> の < > は何？",
    options: [
      "HTML のタグ",
      "ジェネリクス（型を部品に渡す仕組み）",
      "コメント",
      "比較演算子",
    ],
    answerIndex: 1,
    explanation:
      "ジェネリクスは、useState に「この state は Company の配列」と型を伝える書き方です。",
  },
];
