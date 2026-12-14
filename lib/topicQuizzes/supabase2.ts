import type { QuizItem } from "../types";
 
export const SUPABASE_QUIZZES_2: QuizItem[] = [
  {
    question: "Supabase の「Table Editor」では、何ができる？",
    options: [
      "テーブルの中身を、表のように見たり、編集したりする",
      "SQL の言語を学ぶ",
      "アプリを公開する",
      "ログイン画面を作る",
    ],
    answerIndex: 0,
    explanation:
      "登録したデータが、実際に保存されているかを確認するときに使います。",
  },
  {
    question: "Supabase の「SQL Editor」では、何をする？",
    options: [
      "画像を加工する",
      "アプリのデザインを決める",
      "SQL を貼って実行する",
      "Git を操作する",
    ],
    answerIndex: 2,
    explanation:
      "テーブルの作成や、ポリシーの設定などを、SQL で行います。",
  },
  {
    question: "SQL の select は、何をする？",
    options: [
      "データを追加する",
      "データを削除する",
      "テーブルを削除する",
      "データを読み取る（取得する）",
    ],
    answerIndex: 3,
    explanation:
      "select は、読み取りです。追加は insert、更新は update、削除は delete です。",
  },
  {
    question: "SQL の insert は、何をする？",
    options: [
      "データを読み取る",
      "データを追加する",
      "テーブルを削除する",
      "ログインする",
    ],
    answerIndex: 1,
    explanation:
      "新しい行を追加します。アプリで「登録する」を押したときに、裏側で行われる処理です。",
  },
  {
    question: "where を付けずに delete from companies; を実行すると、どうなる？",
    options: [
      "companies のすべての行が削除される",
      "1行だけ削除される",
      "何も起きない",
      "テーブルの名前が変わる",
    ],
    answerIndex: 0,
    explanation:
      "条件（where）がないと、全行が対象になります。実行前に、消えて困るデータがないか確認します。",
  },
  {
    question: "on delete cascade の説明として、正しいものはどれ？",
    options: [
      "データが消えなくなる",
      "テーブルが増える",
      "親の行を削除すると、関連する行も自動で削除される",
      "パスワードが変わる",
    ],
    answerIndex: 2,
    explanation:
      "企業を削除すると、その企業の面接メモも、自動で削除されます。",
  },
  {
    question: "主キー（PK）の説明として、正しいものはどれ？",
    options: [
      "パスワードのこと",
      "テーブルの名前",
      "画面の色",
      "行を区別する、重複しない番号",
    ],
    answerIndex: 3,
    explanation:
      "各テーブルの id が、主キーです。同じ値の行は、作れません。",
  },
  {
    question: "テーブルの列に not null を付けると、どうなる？",
    options: [
      "自動で大文字になる",
      "空のままでは保存できなくなる",
      "データが暗号化される",
      "データが削除される",
    ],
    answerIndex: 1,
    explanation:
      "必ず値が必要な列に付けます。企業名や応募日が、空で登録されるのを防げます。",
  },
  {
    question: "Supabase の「Project URL」は、何のためのもの？",
    options: [
      "管理用のパスワード",
      "メールアドレス",
      "アプリが Supabase に接続するときの、接続先のアドレス",
      "アプリの画面の URL",
    ],
    answerIndex: 2,
    explanation:
      "NEXT_PUBLIC_SUPABASE_URL に設定する値です。画面の URL（Vercel の URL）とは、別のものです。",
  },
  {
    question: "Database Password の扱いとして、正しいものはどれ？",
    options: [
      "コードや README、チャットには書かず、安全な場所に控える",
      "README に書いて共有する",
      "GitHub に載せる",
      "全員に教える",
    ],
    answerIndex: 0,
    explanation:
      "データベースに直接つながる、大切なパスワードです。漏れた可能性があるときは、Settings から再設定します。",
  },
];
