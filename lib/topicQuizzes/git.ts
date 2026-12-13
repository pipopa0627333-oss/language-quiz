import type { QuizItem } from "../types";
 
export const GIT_QUIZZES: QuizItem[] = [
  {
    question: "Git の役割はどれ？",
    options: [
      "アプリを公開する",
      "データを保管する",
      "ファイルの変更履歴を記録・管理する",
      "AI と会話する",
    ],
    answerIndex: 2,
    explanation:
      "Git は、ファイルをいつ・どう変えたかを記録し、前の状態に戻せるようにする道具です。",
  },
  {
    question: "git add . は、何をする？",
    options: [
      "次のコミットに含める変更を選ぶ",
      "GitHub に送る",
      "ファイルを削除する",
      "ライブラリを入れる",
    ],
    answerIndex: 0,
    explanation:
      "「.」は、今のフォルダーの変更すべてという意味です。コミットの前に実行します。",
  },
  {
    question: "git commit は、何をする？",
    options: [
      "GitHub から取得する",
      "アプリを公開する",
      "ファイルを開く",
      "変更を、メッセージ付きで履歴として記録する",
    ],
    answerIndex: 3,
    explanation:
      "commit は、この時点の状態を履歴として残します。-m の後ろに、メッセージを書きます。",
  },
  {
    question: "git push は、何をする？",
    options: [
      "変更を取り消す",
      "履歴を GitHub に送る",
      "ファイルを作る",
      "エラーを直す",
    ],
    answerIndex: 1,
    explanation:
      "commit は自分のパソコンの中の記録です。push で、GitHub に送って初めて、インターネット上に反映されます。",
  },
  {
    question: "git status は、何を確認するコマンド？",
    options: [
      "天気",
      "公開 URL",
      "変更やコミット前のファイルなど、今の状態",
      "ライブラリのバージョン",
    ],
    answerIndex: 2,
    explanation:
      "コミットの前に実行して、.env.local が含まれていないかなどを確認します。",
  },
  {
    question: ".gitignore の役割はどれ？",
    options: [
      "コミットを削除する",
      "ブランチを作る",
      "Git に載せないファイルを指定する",
      "アプリを公開する",
    ],
    answerIndex: 2,
    explanation:
      ".env.local や node_modules など、載せたくないファイルを書いておくと、Git が無視します。",
  },
  {
    question: "git clone は、何をする？",
    options: [
      "変更を取り消す",
      "GitHub 上のリポジトリを、自分のパソコンにコピーする",
      "ブランチを削除する",
      "コミットメッセージを書く",
    ],
    answerIndex: 1,
    explanation:
      "他の人のリポジトリや、自分の別のパソコンに、コードを持ってくるときに使います。",
  },
  {
    question: "コミットメッセージとして、適切なものはどれ？",
    options: [
      "あ",
      "aaa",
      "feat: 企業の削除機能を追加",
      "いろいろ変更",
    ],
    answerIndex: 2,
    explanation:
      "何をしたかが分かる短い文にします。feat（機能追加）、fix（修正）、docs（文書）のような接頭辞を付けると、整理しやすくなります。",
  },
];
