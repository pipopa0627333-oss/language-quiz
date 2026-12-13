import type { QuizItem } from "../types";
 
export const SUPABASE_QUIZZES: QuizItem[] = [
  {
    question: "Supabase とは、何？",
    options: [
      "PostgreSQL を手軽に使える、クラウドのデータベースサービス",
      "コードエディター",
      "Web アプリの公開サービス",
      "AI アシスタント",
    ],
    answerIndex: 0,
    explanation:
      "Supabase は、データベースやログイン機能を、画面から簡単に使えるサービスです。",
  },
  {
    question: "データベースの「テーブル」とは？",
    options: [
      "画像の一覧",
      "データを入れる表（行と列でできている）",
      "パスワードの保管庫",
      "アプリの画面",
    ],
    answerIndex: 1,
    explanation:
      "1件のデータが「行」、項目が「列」です。就活アプリでは、companies テーブルの1行が1社でした。",
  },
  {
    question: "SQL とは、何？",
    options: [
      "画面を作る言語",
      "ブラウザの名前",
      "データベースを操作するための言語",
      "Git のコマンド",
    ],
    answerIndex: 2,
    explanation:
      "select（読む）、insert（追加）、update（更新）、delete（削除）が基本です。求人の「SQL」の経験として書けます。",
  },
  {
    question: "RLS（Row Level Security）の役割はどれ？",
    options: [
      "画面の色を決める",
      "アプリを速くする",
      "コードをバックアップする",
      "行ごとに、誰が読み書きできるかを決める",
    ],
    answerIndex: 3,
    explanation:
      "ログインした本人の行だけを操作できるように、データベース側で守る仕組みです。",
  },
  {
    question: "Supabase Auth は、何をするための機能？",
    options: [
      "画像の加工",
      "文章の翻訳",
      "ログイン（会員登録・認証）",
      "コードの公開",
    ],
    answerIndex: 2,
    explanation:
      "メールアドレスとパスワードでの登録・ログインを任せられます。パスワードは Supabase 側で安全に保管されます。",
  },
  {
    question: "publishable key と secret key の扱いとして、正しいものはどれ？",
    options: [
      "どちらもブラウザのコードに書く",
      "publishable key はブラウザで使ってよいが、secret key は絶対に公開しない",
      "どちらも GitHub に載せてよい",
      "secret key をチャットに貼ってよい",
    ],
    answerIndex: 1,
    explanation:
      "publishable key は、ブラウザで使うことを前提にしたキーです。secret key は、強い権限を持つので、絶対に公開しません。",
  },
  {
    question: "外部キー（FK）とは？",
    options: [
      "別のテーブルの行を指す番号",
      "テーブルの名前",
      "パスワード",
      "画面の部品",
    ],
    answerIndex: 0,
    explanation:
      "interview_notes.company_id が、どの企業のメモかを表します。これで、1社に複数のメモを結びつけられます。",
  },
  {
    question: "localStorage と比べた、データベースの利点はどれ？",
    options: [
      "ブラウザを閉じると消える",
      "インターネットがなくても使える",
      "サーバー側に保存されるので、別の端末やブラウザでも同じデータが見られる",
      "設定が一切いらない",
    ],
    answerIndex: 2,
    explanation:
      "localStorage は、そのブラウザの中だけに保存されます。データベースなら、スマートフォンでも同じデータを見られます。",
  },
];
