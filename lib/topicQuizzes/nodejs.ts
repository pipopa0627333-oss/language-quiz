import type { QuizItem } from "../types";
 
export const NODEJS_QUIZZES: QuizItem[] = [
  {
    question: "Node.js とは、何？",
    options: [
      "画像編集ソフト",
      "JavaScript をブラウザの外でも動かせる実行環境",
      "データベース",
      "ブラウザの名前",
    ],
    answerIndex: 1,
    explanation:
      "Node.js を使うと、JavaScript をパソコンやサーバーで動かせます。Next.js も Node.js の上で動きます。",
  },
  {
    question: "npm とは、何？",
    options: [
      "コードを公開するサービス",
      "エディターの名前",
      "ライブラリ（パッケージ）を入れて管理するツール",
      "データベースの言語",
    ],
    answerIndex: 2,
    explanation:
      "npm は Node.js に付いてくるツールで、他の人が作った部品（ライブラリ）を入れるときに使います。",
  },
  {
    question: "Node.js のバージョンを確認するコマンドはどれ？",
    options: ["git status", "npm run dev", "vercel", "node -v"],
    answerIndex: 3,
    explanation:
      "node -v でバージョンが表示されれば、Node.js が正しく入っています。",
  },
  {
    question: "npm install を実行すると、何が起きる？",
    options: [
      "必要なライブラリがダウンロードされ、インストールされる",
      "アプリが公開される",
      "変更が履歴に記録される",
      "データベースが作られる",
    ],
    answerIndex: 0,
    explanation:
      "package.json に書かれたライブラリを、まとめて入れてくれます。Supabase のライブラリも、これで入れました。",
  },
  {
    question: "package.json の役割はどれ？",
    options: [
      "画像を保存する",
      "使うライブラリや、実行コマンドを記録する",
      "パスワードを保管する",
      "アプリの見た目を決める",
    ],
    answerIndex: 1,
    explanation:
      "プロジェクトの設計図のようなファイルです。scripts の欄に、npm run dev などのコマンドが書かれています。",
  },
  {
    question: "node_modules フォルダーは、GitHub に載せる？",
    options: [
      "必ず載せる",
      "載せない（.gitignore で除外し、npm install で復元できる）",
      "Public のときだけ載せる",
      "パスワードと一緒に載せる",
    ],
    answerIndex: 1,
    explanation:
      "サイズが大きく、package.json から作り直せるので、載せません。create-next-app が作る .gitignore に、最初から含まれています。",
  },
  {
    question: "npm run dev は、何をするコマンド？",
    options: [
      "アプリを公開する",
      "開発用のサーバーを起動し、ブラウザで確認できるようにする",
      "変更を GitHub に送る",
      "ライブラリを削除する",
    ],
    answerIndex: 1,
    explanation:
      "起動すると、http://localhost:3000 で、作っているアプリを確認できます。止めるときは Ctrl + C です。",
  },
  {
    question: "Node.js と JavaScript の関係として、正しいものはどれ？",
    options: [
      "Node.js は言語で、JavaScript は実行環境",
      "Node.js は、JavaScript を動かす場所の1つ",
      "同じものである",
      "Node.js は Java の別名",
    ],
    answerIndex: 1,
    explanation:
      "JavaScript は言語、Node.js はその言語をブラウザの外で動かすための環境です。ブラウザも、JavaScript を動かす場所の1つです。",
  },
];
