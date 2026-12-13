import type { QuizItem } from "../types";
 
export const GITHUB_QUIZZES: QuizItem[] = [
  {
    question: "GitHub の主な役割はどれ？",
    options: [
      "コードを書く",
      "Git の履歴を含むコードを、インターネット上で保管・共有する",
      "Web アプリを動かすサーバーを提供する",
      "データベースを作る",
    ],
    answerIndex: 1,
    explanation:
      "GitHub は、コードと変更履歴をインターネット上に置くサービスです。バックアップや共同作業、ポートフォリオの公開に使います。",
  },
  {
    question: "Git と GitHub の関係として正しいものはどれ？",
    options: [
      "同じものである",
      "Git は履歴を管理する道具で、GitHub はそれを置いて共有するサービス",
      "GitHub は Git の古い名前",
      "Git は GitHub の有料版",
    ],
    answerIndex: 1,
    explanation:
      "Git は自分のパソコンで動く道具、GitHub はその履歴をインターネット上に置くサービスです。",
  },
  {
    question: "リポジトリとは、何のこと？",
    options: [
      "コードと変更履歴を入れておく保管庫",
      "パスワードの一覧",
      "アプリの画面デザイン",
      "エラーの一覧",
    ],
    answerIndex: 0,
    explanation: "アプリ1つにつき、リポジトリ1つを作るのが基本です。",
  },
  {
    question: "Public と Private の違いはどれ？",
    options: [
      "使える言語が違う",
      "Public は誰でも見られ、Private は許可した人だけが見られる",
      "Private は削除できない",
      "Public は有料",
    ],
    answerIndex: 1,
    explanation:
      "ポートフォリオとして見せたいときは Public にします。そのため、秘密の情報は載せないよう注意が必要です。",
  },
  {
    question: "README.md の役割はどれ？",
    options: [
      "アプリの設定を保存する",
      "パスワードを保管する",
      "リポジトリの表紙として、何のアプリかを説明する",
      "コードを自動で書く",
    ],
    answerIndex: 2,
    explanation:
      "リポジトリを開いたときに、最初に表示される説明書です。面接官も、最初に見ることが多いです。",
  },
  {
    question: "Issue は、何のための機能？",
    options: [
      "画像を保存する",
      "やることや不具合を記録・管理する",
      "アプリを公開する",
      "ファイルを暗号化する",
    ],
    answerIndex: 1,
    explanation:
      "タスク管理に使えます。コミットメッセージに closes #番号 と書くと、Issue を自動で閉じられます。",
  },
  {
    question: "Pull Request（プルリクエスト）とは？",
    options: [
      "コードを削除する依頼",
      "変更を取り込んでもらうための依頼（レビューにも使う）",
      "アプリを公開する操作",
      "アカウントを作る操作",
    ],
    answerIndex: 1,
    explanation:
      "別の作業用ブランチで行った変更を、本体に取り込んでよいか、確認してもらう仕組みです。",
  },
  {
    question: "GitHub の Public リポジトリに、絶対に載せてはいけないものはどれ？",
    options: [
      "README.md",
      "画面のコード",
      "パスワードや Secret key を書いたファイル（.env.local など）",
      "docs フォルダー",
    ],
    answerIndex: 2,
    explanation:
      "Public は誰でも見られます。パスワードやキーを載せると、悪用される危険があります。.gitignore で除外します。",
  },
];
