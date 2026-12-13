import type { QuizItem } from "../types";
 
export const CLAUDE_QUIZZES: QuizItem[] = [
  {
    question: "Claude を開発している会社はどれ？",
    options: ["Vercel", "GitHub", "Anthropic", "Supabase"],
    answerIndex: 2,
    explanation:
      "Claude は、Anthropic が開発した AI アシスタントです。Vercel、GitHub、Supabase は、それぞれ別のサービスです。",
  },
  {
    question: "AI への依頼文のことを、何と呼ぶ？",
    options: ["プロンプト", "コミット", "デプロイ", "テーブル"],
    answerIndex: 0,
    explanation:
      "AI に送る質問や指示を、プロンプトと呼びます。書き方で、答えの質が変わります。",
  },
  {
    question: "Claude に作業を頼むとき、伝えると結果がよくなるものはどれ？",
    options: ["天気", "目的・環境・現状・要件", "好きな色", "年齢だけ"],
    answerIndex: 1,
    explanation:
      "何をしたいか（目的）、使っている道具（環境）、今の状態（現状）、必要なこと（要件）を伝えると、的確な答えが返ってきます。",
  },
  {
    question:
      "エラーが出たときに Claude に伝えると、原因を絞りやすいものはどれ？",
    options: [
      "「動かない」の一言だけ",
      "実行したコマンド、エラー全文、該当のコード",
      "エラー画面を見ないで予想した内容",
      "パスワード",
    ],
    answerIndex: 1,
    explanation:
      "エラー全文と、どの操作で出たかが分かると、原因を特定しやすくなります。",
  },
  {
    question: "Claude が書いたコードを使うときの、正しい姿勢はどれ？",
    options: [
      "そのまま貼って、確認はしない",
      "動作を確認し、内容を理解してから採用する",
      "エラーが出たら、AI のせいにして終わる",
      "コードを一切読まない",
    ],
    answerIndex: 1,
    explanation:
      "AI の答えは、間違っていることもあります。動かして確かめ、意味を理解してから使います。",
  },
  {
    question: "AI がもっともらしい誤りを答えてしまうことを、何と呼ぶ？",
    options: ["デプロイ", "ビルド", "コミット", "ハルシネーション"],
    answerIndex: 3,
    explanation:
      "存在しない関数や、間違った手順を、自信ありげに答えることがあります。公式ドキュメントでの確認が大切です。",
  },
  {
    question: "Claude のチャットに貼ってはいけないものはどれ？",
    options: [
      "エラーメッセージ",
      "パスワードや Secret key、他人の個人情報",
      "画面のコード（秘密情報を含まない部分）",
      "やりたいことの説明",
    ],
    answerIndex: 1,
    explanation:
      "パスワードやキーは、チャットや資料に貼らないようにします。貼ってしまったときは、再発行や再設定をします。",
  },
  {
    question:
      "面接で、AI を使って開発した経験を話すとき、大切なことはどれ？",
    options: [
      "AI が全部書いたと説明する",
      "AI の使用は隠す",
      "どこまで自分で理解し、判断したかを説明できるようにする",
      "AI の名前だけ言う",
    ],
    answerIndex: 2,
    explanation:
      "AI を使ったこと自体より、内容を理解し、自分で判断して採用した点を、説明できることが大切です。",
  },
];
