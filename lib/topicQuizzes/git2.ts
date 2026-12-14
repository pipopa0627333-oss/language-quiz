import type { QuizItem } from "../types";
 
export const GIT_QUIZZES_2: QuizItem[] = [
  {
    question: "git log は、何をするコマンド？",
    options: [
      "ファイルを削除する",
      "コミットの履歴を表示する",
      "GitHub に送る",
      "ライブラリを入れる",
    ],
    answerIndex: 1,
    explanation:
      "コミットメッセージ、日時、作成者が、新しい順に表示されます。",
  },
  {
    question: "git branch -M main は、何をする？",
    options: [
      "今のブランチの名前を、main に変える",
      "ブランチを削除する",
      "GitHub に送る",
      "変更を取り消す",
    ],
    answerIndex: 0,
    explanation:
      "最初のブランチ名が master のときなどに、main へ変えるために実行します。",
  },
  {
    question: "git remote add origin（URL）は、何をする？",
    options: [
      "ファイルを作る",
      "コミットを削除する",
      "送り先（GitHub のリポジトリ）を、origin という名前で登録する",
      "ブランチを移動する",
    ],
    answerIndex: 2,
    explanation:
      "登録すると、git push で、その URL のリポジトリに送れます。URL に余計な文字があると、push が失敗します。",
  },
  {
    question: "git pull は、何をする？",
    options: [
      "変更を GitHub に送る",
      "ファイルを削除する",
      "ブランチを作る",
      "GitHub の最新の変更を、自分のパソコンに取り込む",
    ],
    answerIndex: 3,
    explanation:
      "別のパソコンで push した変更を、今のパソコンに取り込むときなどに使います。",
  },
  {
    question: "git diff は、何を表示する？",
    options: [
      "公開 URL",
      "ファイルのどこを、どう変更したかの差",
      "ライブラリの一覧",
      "アプリの画面",
    ],
    answerIndex: 1,
    explanation:
      "追加した行や、消した行が分かります。コミットの前に、変更の内容を確認できます。",
  },
  {
    question: "git restore app/page.tsx は、何をする？",
    options: [
      "そのファイルを、GitHub に送る",
      "そのファイルの名前を変える",
      "そのファイルの変更を、最後のコミットの状態に戻す",
      "新しいブランチを作る",
    ],
    answerIndex: 2,
    explanation:
      "変更を元に戻します。戻したくない内容が消えないか、実行前に確認します。",
  },
  {
    question: "git config --global user.name と user.email は、何のため？",
    options: [
      "コミットに記録される、名前とメールアドレスを設定する",
      "GitHub のパスワードを設定する",
      "ブランチを作る",
      "アプリを公開する",
    ],
    answerIndex: 0,
    explanation:
      "最初に1回だけ設定します。コミットの作成者として、履歴に残ります。",
  },
  {
    question: "git commit をせずに git push を実行すると、どうなる？",
    options: [
      "変更が自動でコミットされる",
      "GitHub のデータが消える",
      "アプリが公開される",
      "新しい変更は送られない（コミット済みの履歴だけが送られる）",
    ],
    answerIndex: 3,
    explanation:
      "push で送られるのは、コミットした履歴だけです。add → commit → push の順番が大切です。",
  },
  {
    question: "コミットメッセージの「fix:」は、どんな変更を表すことが多い？",
    options: [
      "新しい機能の追加",
      "不具合の修正",
      "文書の更新",
      "ファイルの削除だけ",
    ],
    answerIndex: 1,
    explanation:
      "feat は機能の追加、fix は不具合の修正、docs は文書の変更、という使い分けが一般的です。",
  },
  {
    question: "git init は、何をする？",
    options: [
      "GitHub から取得する",
      "ブランチを削除する",
      "そのフォルダーで、Git の管理を始める",
      "履歴を表示する",
    ],
    answerIndex: 2,
    explanation:
      "create-next-app は、これを自動で行い、最初のコミットまで作ってくれます。",
  },
];
