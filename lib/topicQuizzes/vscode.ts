import type { QuizItem } from "../types";
 
export const VSCODE_QUIZZES: QuizItem[] = [
  {
    question: "VS Code の説明として正しいものはどれ？",
    options: [
      "プログラムを公開するサービス",
      "ソースコードを書くためのエディター",
      "データを保管するデータベース",
      "質問に答える AI アシスタント",
    ],
    answerIndex: 1,
    explanation:
      "VS Code は、プログラムを書くための無料のコードエディターです。公開は Vercel、データの保管は Supabase、AI は Claude の役割です。",
  },
  {
    question: "VS Code に新しい機能を足す仕組みはどれ？",
    options: ["ブックマーク", "ショートカット", "拡張機能（Extensions）", "フォーク"],
    answerIndex: 2,
    explanation:
      "拡張機能を入れると、言語ごとの入力補完や、見た目の変更などができるようになります。",
  },
  {
    question: "VS Code の「ターミナル」では、何をする？",
    options: [
      "コマンドを文字で入力して実行する",
      "画像を編集する",
      "動画を再生する",
      "メールを送る",
    ],
    answerIndex: 0,
    explanation:
      "npm run dev や git push などのコマンドを、文字で入力して実行します。",
  },
  {
    question: "ファイルを保存するショートカットキーはどれ？",
    options: ["Ctrl + C", "Ctrl + V", "Ctrl + Z", "Ctrl + S"],
    answerIndex: 3,
    explanation:
      "Ctrl + S が保存です。Ctrl + C はコピー、Ctrl + V は貼り付け、Ctrl + Z は元に戻す操作です。",
  },
  {
    question: "エディターのタブ名の横に ● が出ているのは、どういう状態？",
    options: [
      "エラーがある",
      "保存されていない変更がある",
      "Git に送信済み",
      "ファイルが読み取り専用",
    ],
    answerIndex: 1,
    explanation:
      "保存し忘れの目印です。保存しないまま実行すると、画面が変わらない原因になります。",
  },
  {
    question: "左側の「エクスプローラー」には、何が表示される？",
    options: [
      "開いているフォルダーとファイルの一覧",
      "インターネットの閲覧履歴",
      "実行中のアプリの一覧",
      "受信したメール",
    ],
    answerIndex: 0,
    explanation:
      "プロジェクトのフォルダーとファイルが一覧で見えます。新しいファイルやフォルダーも、ここで作ります。",
  },
  {
    question: "コードに赤い波線が出たとき、まず何をするのがよい？",
    options: [
      "無視して実行する",
      "ファイルを削除する",
      "線にカーソルを合わせて、エラーの内容を読む",
      "VS Code を再インストールする",
    ],
    answerIndex: 2,
    explanation:
      "赤い波線は、エラーや型の問題の目印です。カーソルを合わせると、理由が表示されます。",
  },
  {
    question: "VS Code の「ソース管理」では、何ができる？",
    options: [
      "アプリを公開する",
      "データベースの表を作る",
      "AI とチャットする",
      "Git の変更を確認し、コミットなどを行う",
    ],
    answerIndex: 3,
    explanation:
      "どのファイルを変更したかを確認し、コミットなどの Git の操作を、画面で行えます。",
  },
];
