import type { QuizItem } from "../types";
 
export const VERCEL_QUIZZES_2: QuizItem[] = [
  {
    question: "Vercel でプロジェクトを新しく作るとき、何を選んで取り込む（Import する）？",
    options: [
      "VS Code の拡張機能",
      "Supabase のテーブル",
      "GitHub のリポジトリ",
      "Claude の会話",
    ],
    answerIndex: 2,
    explanation:
      "GitHub と連携して、公開したいリポジトリを選びます。リポジトリが空だと、取り込みに失敗します。",
  },
  {
    question: "環境変数を後から追加したとき、反映するために必要な操作はどれ？",
    options: [
      "再デプロイ（Redeploy）",
      "VS Code の再起動",
      "ブラウザの履歴の削除",
      "Git のブランチの削除",
    ],
    answerIndex: 0,
    explanation:
      "環境変数は、ビルドのときに組み込まれます。追加や変更のあとは、再デプロイが必要です。",
  },
  {
    question: "Framework Preset を「Next.js」にするのは、なぜ？",
    options: [
      "画面の色を決めるため",
      "データベースを作るため",
      "パスワードを守るため",
      "Vercel が、アプリの種類を判断し、正しくビルドするため",
    ],
    answerIndex: 3,
    explanation:
      "「Other」のままだと、ビルドに失敗して、公開した画面が 404 になることがあります。",
  },
  {
    question: "Vercel の「Deployments」の画面で、分かることはどれ？",
    options: [
      "GitHub のスターの数",
      "どのコミットが、いつデプロイされ、成功したか失敗したか",
      "アプリの利用者の名前",
      "データベースの中身",
    ],
    answerIndex: 1,
    explanation:
      "デプロイの履歴と、状態（Ready や Error）、ビルドのログが見られます。",
  },
  {
    question: "Deployments の状態が「Ready」とは、どういう意味？",
    options: [
      "ビルドの途中",
      "エラーで止まっている",
      "デプロイが成功し、公開されている",
      "削除された",
    ],
    answerIndex: 2,
    explanation:
      "Ready は、公開の準備が整い、URL で見られる状態です。丸いアイコンが回っている間は、まだ作成中です。",
  },
  {
    question: "同じリポジトリを、Vercel で何度も Import すると、どうなる？",
    options: [
      "自動で1つにまとまる",
      "リポジトリが削除される",
      "エラーで Import できなくなる",
      "同じ内容のプロジェクトが、複数できてしまう",
    ],
    answerIndex: 3,
    explanation:
      "不要なものは、Settings → General の一番下の「Delete Project」で削除できます。削除する前に、プロジェクト名をよく確認します。",
  },
  {
    question: "Vercel の「Preview」デプロイの説明として、正しいものはどれ？",
    options: [
      "本番のデータを削除する",
      "本番とは別の、確認用の URL で変更を試せる",
      "アプリを非公開にする",
      "ログインが不要になる",
    ],
    answerIndex: 1,
    explanation:
      "main 以外のブランチや、Pull Request ごとに、確認用のデプロイが作られます。",
  },
  {
    question: "公開 URL を README に書くのは、なぜ？",
    options: [
      "アプリを速くするため",
      "データを保管するため",
      "エラーを消すため",
      "面接官が、すぐにアプリを見られるようにするため",
    ],
    answerIndex: 3,
    explanation:
      "動くアプリを、その場で見てもらえます。コードを読む前に、アプリの全体像が伝わります。",
  },
  {
    question: "NEXT_PUBLIC_ で始まる環境変数は、どうなる？",
    options: [
      "自動で暗号化される",
      "Vercel だけが読める",
      "ブラウザ側のコードからも見えるようになる",
      "自動で削除される",
    ],
    answerIndex: 2,
    explanation:
      "だから、Secret key のような秘密の値には、NEXT_PUBLIC_ を付けてはいけません。publishable key は、ブラウザで使う前提のキーなので、問題ありません。",
  },
  {
    question: "不要になったプロジェクトを削除する場所は、どれ？",
    options: [
      "Deployments の「Visit」",
      "Settings → General の一番下の「Delete Project」",
      "Domains の「Add」",
      "Analytics の「Export」",
    ],
    answerIndex: 1,
    explanation:
      "プロジェクトを開き、Settings → General の一番下にあります。ほかのアプリのプロジェクトを、間違えて削除しないよう、名前を確認します。",
  },
];
