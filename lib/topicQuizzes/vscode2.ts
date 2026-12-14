import type { QuizItem } from "../types";
 
export const VSCODE_QUIZZES_2: QuizItem[] = [
  {
    question:
      "あらゆる操作を名前で検索して実行できる「コマンドパレット」を開くショートカットはどれ？",
    options: ["Ctrl + Q", "Ctrl + Shift + P", "Ctrl + W", "Ctrl + Tab"],
    answerIndex: 1,
    explanation:
      "Ctrl + Shift + P で開きます。操作の名前を入力すると、メニューを探さずに実行できます。",
  },
  {
    question: "ファイル名を入力して、ファイルをすばやく開くショートカットはどれ？",
    options: ["Ctrl + P", "Ctrl + B", "Ctrl + N", "Ctrl + H"],
    answerIndex: 0,
    explanation:
      "Ctrl + P で、ファイル名の一部を入力すると、候補が出ます。ファイルが増えたときに便利です。",
  },
  {
    question: "選択した行を、コメントにしたり、コメントを外したりするショートカットはどれ？",
    options: ["Ctrl + D", "Ctrl + ;", "Ctrl + /", "Ctrl + ]"],
    answerIndex: 2,
    explanation:
      "Ctrl + / で、行頭に // が付いたり外れたりします。一時的にコードを無効にしたいときにも使えます。",
  },
  {
    question: "README.md の見た目（プレビュー）を表示するショートカットはどれ？",
    options: ["Ctrl + V", "Ctrl + Shift + M", "Ctrl + K", "Ctrl + Shift + V"],
    answerIndex: 3,
    explanation:
      "Markdown のプレビューが開きます。Ctrl + V は、ふつうの貼り付けです。",
  },
  {
    question: "保存し忘れを防ぐために、変更を自動で保存する設定はどれ？",
    options: ["自動保存（Auto Save）", "ミニマップ", "ズーム", "ワードラップ"],
    answerIndex: 0,
    explanation:
      "「ファイル」メニューから、自動保存をオンにできます。保存し忘れて、画面が変わらない失敗を減らせます。",
  },
  {
    question:
      "エクスプローラーで、ファイル名の横に「M」と出ているのは、どういう意味？",
    options: [
      "メモが付いている",
      "Git で、変更されたファイル（Modified）",
      "別のフォルダーへ移動した",
      "Microsoft が作ったファイル",
    ],
    answerIndex: 1,
    explanation:
      "M は、変更されたファイルです。U は、新しく作られて、まだ Git に登録されていないファイルです。",
  },
  {
    question: "プロジェクトのフォルダーを開いてから作業する理由として、正しいものはどれ？",
    options: [
      "画面の色が変わるから",
      "ファイルが自動で削除されるから",
      "インターネットにつながるから",
      "ターミナルや一覧が、そのフォルダーを基準に動くから",
    ],
    answerIndex: 3,
    explanation:
      "ターミナルは、開いているフォルダーの中から始まります。別のフォルダーでコマンドを実行しないよう、プロンプトの最後を確認します。",
  },
  {
    question: "別のプロジェクトの作業を、混ぜずに行う方法として適切なものはどれ？",
    options: [
      "同じウィンドウに、ファイルをまとめて入れる",
      "すべてのコードを、1つのフォルダーに入れる",
      "「新しいウィンドウ」を開き、別のフォルダーを開く",
      "ターミナルだけを切り替える",
    ],
    answerIndex: 2,
    explanation:
      "ウィンドウを分けると、左上のフォルダー名で、どのプロジェクトか区別できます。ファイルの貼り間違いを防げます。",
  },
  {
    question: "ターミナルを新しく開く方法として、正しいものはどれ？",
    options: [
      "「ファイル → 新規」",
      "「ターミナル → 新しいターミナル」",
      "「表示 → 外観」",
      "「ヘルプ → 更新」",
    ],
    answerIndex: 1,
    explanation:
      "メニューの「ターミナル → 新しいターミナル」で開きます。画面の下に、ターミナルが現れます。",
  },
  {
    question: "開いているファイルの中で、文字を検索するショートカットはどれ？",
    options: ["Ctrl + G", "Ctrl + K", "Ctrl + L", "Ctrl + F"],
    answerIndex: 3,
    explanation:
      "Ctrl + F で、検索欄が出ます。変数の名前を探すときなどに使います。",
  },
];
