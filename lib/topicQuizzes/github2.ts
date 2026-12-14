import type { QuizItem } from "../types";
 
export const GITHUB_QUIZZES_2: QuizItem[] = [
  {
    question: "GitHub のリポジトリの「Commits」では、何が見られる？",
    options: [
      "アプリの利用者の一覧",
      "データベースの中身",
      "コミットの履歴（いつ、何を変更したか）",
      "公開 URL の一覧",
    ],
    answerIndex: 2,
    explanation:
      "コミットメッセージと日時が、新しい順に並びます。作業の記録として、面接官にも見てもらえます。",
  },
  {
    question:
      "リポジトリを作ったあとに表示される、https://github.com/…/….git の URL は、何に使う？",
    options: [
      "アプリの公開 URL として使う",
      "push の送り先として、git remote add origin に登録する",
      "パスワードとして使う",
      "画像の保存先として使う",
    ],
    answerIndex: 1,
    explanation:
      "この URL を、origin という名前で登録すると、git push で、そのリポジトリに送れます。",
  },
  {
    question: "初めて push するとき、ブラウザで GitHub へのサインインを求められるのは、なぜ？",
    options: [
      "GitHub に、本人であることを確認し、許可するため",
      "アプリが公開されるため",
      "ファイルが削除されるため",
      "Vercel に切り替えるため",
    ],
    answerIndex: 0,
    explanation:
      "許可を待つ間、ターミナルが止まって見えることがあります。ブラウザの画面を確認します。",
  },
  {
    question: "GitHub の「Fork（フォーク）」は、何をする機能？",
    options: [
      "リポジトリを削除する",
      "ブランチの名前を変える",
      "他の人のリポジトリを、自分のアカウントにコピーする",
      "パスワードを変える",
    ],
    answerIndex: 2,
    explanation:
      "他の人のコードを、自分のアカウントにコピーして、自由に試せます。変更の提案（Pull Request）にも使います。",
  },
  {
    question: "GitHub の「Star（スター）」は、何のためのもの？",
    options: [
      "リポジトリを非公開にする",
      "気に入ったリポジトリに付ける、ブックマークのような印",
      "コミットを削除する",
      "アプリを公開する",
    ],
    answerIndex: 1,
    explanation:
      "あとから見返したいリポジトリに付けます。スターの数が、人気の目安になることもあります。",
  },
  {
    question: "main ブランチとは、どのようなもの？",
    options: [
      "削除用のブランチ",
      "パスワード用のブランチ",
      "一時的なメモ用のブランチ",
      "リポジトリの基準となる、主なブランチ",
    ],
    answerIndex: 3,
    explanation:
      "Vercel は、通常、main ブランチへの push を、本番として公開します。",
  },
  {
    question: "リポジトリの「License（ライセンス）」は、何を示すもの？",
    options: [
      "他の人が、そのコードをどこまで使ってよいかの決まり",
      "アプリの利用料金",
      "パスワードの強さ",
      "画像のサイズ",
    ],
    answerIndex: 0,
    explanation:
      "コードの利用条件を示します。公開するコードを、他の人に使ってもらう場合に、決めておくと安心です。",
  },
  {
    question:
      "自分のパソコンにあるプロジェクトを push するとき、新しいリポジトリに README などを追加しないのは、なぜ？",
    options: [
      "容量がいっぱいになるから",
      "公開できなくなるから",
      "自分のパソコンの履歴と食い違い、push のときに問題が起きやすいから",
      "Vercel が使えなくなるから",
    ],
    answerIndex: 2,
    explanation:
      "GitHub 側にも履歴ができると、ローカルの履歴と合わなくなります。空のリポジトリに push するのが、いちばん簡単です。",
  },
  {
    question:
      "Vercel で Import するときに「リポジトリが空」というエラーが出る、よくある原因はどれ？",
    options: [
      "パスワードが違う",
      "まだ GitHub に push していない",
      "VS Code が古い",
      "ブラウザが古い",
    ],
    answerIndex: 1,
    explanation:
      "GitHub にファイルが見えない状態です。先に git push を済ませ、リポジトリにファイルが見えるのを確認します。",
  },
  {
    question: "GitHub のプロフィールの「Pin（ピン留め）」で、何ができる？",
    options: [
      "リポジトリを削除できる",
      "パスワードを変更できる",
      "コードを自動で書ける",
      "見せたいリポジトリを、プロフィールに目立つように表示できる",
    ],
    answerIndex: 3,
    explanation:
      "ポートフォリオにしたいリポジトリを、ピン留めしておくと、プロフィールを開いた人の目に留まりやすくなります。",
  },
];
