import type { QuizItem } from "../types";
 
export const PYTHON_QUIZZES: QuizItem[] = [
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
  {
    question: "Python でリスト（変更できる配列）を作る書き方はどれ？",
    options: ["(1, 2, 3)", "[1, 2, 3]", "{1, 2, 3}", "<1, 2, 3>"],
    answerIndex: 1,
    explanation:
      "[ ] がリストです。( ) はタプル（変更できない）、{ } はセット（重複しない集まり）になります。",
  },
  {
    question: 'キーと値のペアを持つ型（例：{"name": "Taro"}）はどれ？',
    options: ["list", "tuple", "dict", "set"],
    answerIndex: 2,
    explanation:
      "dict（辞書）は、キーで値を取り出せます。JavaScript のオブジェクトに近い型です。",
  },
  {
    question: "for i in range(3): print(i) を実行すると、表示される数字はどれ？",
    options: ["1 2 3", "0 1 2", "0 1 2 3", "3"],
    answerIndex: 1,
    explanation: "range(3) は 0 から始まり、3 の手前の 2 までです。",
  },
  {
    question: "Python で関数を定義するときのキーワードはどれ？",
    options: ["function", "def", "fn", "func"],
    answerIndex: 1,
    explanation: "def hello(): のように書きます。function は JavaScript です。",
  },
  {
    question: "Python で1行コメントを書く記号はどれ？",
    options: ["//", "#", "--", "/* */"],
    answerIndex: 1,
    explanation: "# から行末までがコメントになります。// は Java や C# などの書き方です。",
  },
  {
    question: "文字列に変数を埋め込む f文字列（f-string）の書き方はどれ？",
    options: [
      '"Hello ${name}"',
      '$"Hello {name}"',
      'f"Hello {name}"',
      '"Hello" % {name}',
    ],
    answerIndex: 2,
    explanation:
      '先頭に f を付けた f"..." で、{ } の中に変数を埋め込めます。$"..." は C# の書き方です。',
  },
  {
    question: "Python の真偽値の正しい書き方はどれ？",
    options: ["true / false", "True / False", "TRUE / FALSE", "yes / no"],
    answerIndex: 1,
    explanation:
      "Python は先頭が大文字の True と False です。小文字の true は、JavaScript や Java の書き方です。",
  },
];
