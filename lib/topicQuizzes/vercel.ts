import type { QuizItem } from "../types";
 
export const VERCEL_QUIZZES: QuizItem[] = [
  {
    question: "Vercel の主な役割はどれ？",
    options: [
      "Web アプリをインターネットに公開する",
      "コードを書く",
      "データベースの表を作る",
      "AI に質問する",
    ],
    answerIndex: 0,
    explanation:
      "Vercel は、作った Web アプリをインターネットに公開（デプロイ）するサービスです。",
  },
  {
    question: "「デプロイ」の意味として正しいものはどれ？",
    options: [
      "コードを削除すること",
      "作ったアプリをインターネットに公開すること",
      "変更を履歴に記録すること",
      "ライブラリをインストールすること",
    ],
    answerIndex: 1,
    explanation:
      "デプロイは、作ったアプリを、他の人が使える状態にすることです。",
  },
  {
    question: "GitHub と連携した Vercel で、git push をするとどうなる？",
    options: [
      "何も起きない",
      "データベースが消える",
      "自動でビルドされ、再公開される",
      "VS Code が閉じる",
    ],
    answerIndex: 2,
    explanation:
      "push のたびに自動でビルドと公開が行われるので、公開の作業を毎回しなくて済みます。",
  },
  {
    question: "Vercel の環境変数に登録するのに向いているものはどれ？",
    options: [
      "画面の見出しの文字",
      "接続先やキーなど、コードに直接書きたくない設定",
      "CSS のクラス名",
      "画像の説明文",
    ],
    answerIndex: 1,
    explanation:
      "Supabase の接続先のような設定は、コードに直接書かず、環境変数として登録します。",
  },
  {
    question: "「ビルド」とは、何をすること？",
    options: [
      "ソースコードを、公開できる形に組み立てること",
      "ファイルの名前を変えること",
      "サーバーを買うこと",
      "コードに色を付けること",
    ],
    answerIndex: 0,
    explanation:
      "npm run build は、アプリを公開用の形に組み立てます。エラーが出ると、公開にも失敗します。",
  },
  {
    question: ".env.local の内容を、公開したアプリでも使うには、どうする？",
    options: [
      "GitHub に .env.local を載せる",
      "Vercel の環境変数に、同じ値を別に登録する",
      "何もしなくても自動で入る",
      "コードの中に直接書く",
    ],
    answerIndex: 1,
    explanation:
      ".env.local は GitHub に載せないため、Vercel には別に登録します。後から追加したときは、再デプロイが必要です。",
  },
  {
    question: "デプロイが失敗したとき、最初に見るものはどれ？",
    options: [
      "ビルドのログ（エラーメッセージ）",
      "GitHub のスターの数",
      "VS Code の拡張機能の一覧",
      "Supabase のテーブルの数",
    ],
    answerIndex: 0,
    explanation:
      "ビルドのログに、失敗した原因が表示されます。エラー全文を、そのまま確認します。",
  },
  {
    question: "Vercel が発行する URL は、何のためのもの？",
    options: [
      "パスワードを保管する",
      "コードをバックアップする",
      "コミットを記録する",
      "アプリを開いて使うための、インターネット上の住所",
    ],
    answerIndex: 3,
    explanation:
      "この URL を開くと、誰でもアプリを使えます。README に書いておくと、面接官がすぐに見られます。",
  },
];
