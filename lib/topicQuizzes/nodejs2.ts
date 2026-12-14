import type { QuizItem } from "../types";
 
export const NODEJS_QUIZZES_2: QuizItem[] = [
  {
    question: "Node.js をインストールするとき、安定して使いたいなら選ぶとよいものはどれ？",
    options: [
      "LTS（長期サポート版）",
      "最新の開発版だけ",
      "古いバージョンだけ",
      "バージョンは気にしない",
    ],
    answerIndex: 0,
    explanation:
      "LTS は、長い期間サポートされる、安定した版です。初心者は、LTS を選ぶと安心です。",
  },
  {
    question: "npm run build は、何をするコマンド？",
    options: [
      "開発サーバーを起動する",
      "ライブラリを削除する",
      "アプリを公開できる形に組み立てる",
      "コードを履歴に記録する",
    ],
    answerIndex: 2,
    explanation:
      "公開前の最終確認として実行します。エラーなく終われば、Vercel でも、ビルドに成功しやすくなります。",
  },
  {
    question: "npx create-next-app@latest の npx は、何をする？",
    options: [
      "パッケージを削除する",
      "Git に変更を送る",
      "アプリを公開する",
      "パッケージを実行する（必要なら一時的にダウンロードする）",
    ],
    answerIndex: 3,
    explanation:
      "インストールを済ませなくても、パッケージのコマンドをすぐに実行できます。",
  },
  {
    question:
      "npm install @supabase/supabase-js を実行すると、package.json はどうなる？",
    options: [
      "何も変わらない",
      "使うライブラリとして、記録が追加される",
      "ファイルが削除される",
      "パスワードが書かれる",
    ],
    answerIndex: 1,
    explanation:
      "dependencies の欄に、ライブラリの名前とバージョンが書き足されます。",
  },
  {
    question: "package-lock.json は、何を記録するファイル？",
    options: [
      "画像のデータ",
      "パスワード",
      "アプリの公開 URL",
      "インストールしたライブラリの、正確なバージョン",
    ],
    answerIndex: 3,
    explanation:
      "誰が npm install をしても、同じバージョンが入るようにするためのファイルです。Git に載せます。",
  },
  {
    question: "http://localhost:3000 の「3000」は、何を表す？",
    options: [
      "ファイルの数",
      "ユーザーの人数",
      "ポート番号（アプリが待ち受けている入口の番号）",
      "アプリのバージョン",
    ],
    answerIndex: 2,
    explanation:
      "Next.js の開発サーバーは、ふつう 3000 番で待ち受けます。localhost は「自分のパソコン」という意味です。",
  },
  {
    question: "「ポートが使用中」と出たとき、よくある原因はどれ？",
    options: [
      "インターネットが切れた",
      "すでに npm run dev が動いている",
      "パスワードが違う",
      "ファイルが多すぎる",
    ],
    answerIndex: 1,
    explanation:
      "別のターミナルで動いているものを止めるか、Ctrl + C で止めてから、もう一度実行します。",
  },
  {
    question: "開発サーバーを止めるときに押すキーはどれ？",
    options: ["Ctrl + C", "Ctrl + S", "Ctrl + V", "Ctrl + Z"],
    answerIndex: 0,
    explanation:
      "Ctrl + C で、実行中のコマンドを止められます。ターミナルで、貼り付けや保存ではありません。",
  },
  {
    question:
      "PowerShell で npm を実行したとき「スクリプトの実行が無効」と出た。チェックリストで案内した対処はどれ？",
    options: [
      "パソコンを初期化する",
      "ターミナルを Command Prompt に切り替えて、同じコマンドを実行する",
      "Node.js を削除する",
      "VS Code を閉じる",
    ],
    answerIndex: 1,
    explanation:
      "ターミナル右上の「＋」の横の矢印から、Command Prompt を選んで、同じコマンドを実行します。",
  },
  {
    question: ".env.local を書き換えたあと、反映するために必要な操作はどれ？",
    options: [
      "何もしない",
      "ブラウザの色を変える",
      "npm run dev を止めて、起動し直す",
      "Git の履歴を消す",
    ],
    answerIndex: 2,
    explanation:
      "環境変数は、起動したときに読み込まれます。書き換えたら、Ctrl + C で止めて、もう一度 npm run dev を実行します。",
  },
];
