import type { Topic } from "./types";
import { VSCODE_QUIZZES } from "./topicQuizzes/vscode";
import { VSCODE_QUIZZES_2 } from "./topicQuizzes/vscode2";
import { VERCEL_QUIZZES } from "./topicQuizzes/vercel";
import { VERCEL_QUIZZES_2 } from "./topicQuizzes/vercel2";
import { GITHUB_QUIZZES } from "./topicQuizzes/github";
import { GITHUB_QUIZZES_2 } from "./topicQuizzes/github2";
import { CLAUDE_QUIZZES } from "./topicQuizzes/claude";
import { CLAUDE_QUIZZES_2 } from "./topicQuizzes/claude2";
import { NODEJS_QUIZZES } from "./topicQuizzes/nodejs";
import { NODEJS_QUIZZES_2 } from "./topicQuizzes/nodejs2";
import { GIT_QUIZZES } from "./topicQuizzes/git";
import { GIT_QUIZZES_2 } from "./topicQuizzes/git2";
import { SUPABASE_QUIZZES } from "./topicQuizzes/supabase";
import { SUPABASE_QUIZZES_2 } from "./topicQuizzes/supabase2";
import { SEINFRA_QUIZZES } from "./topicQuizzes/seinfra";
import { SEINFRA_QUIZZES_2 } from "./topicQuizzes/seinfra2";
 
export const TOPICS: Topic[] = [
  {
    slug: "vscode",
    name: "Visual Studio Code（VS Code）",
    category: "ツール",
    tagline: "Microsoft が提供する、無料のコードエディター",
    summary:
      "プログラムを書くための道具（コードエディター）です。拡張機能を入れると、言語ごとの入力補完やエラー表示が使えます。ターミナルや Git の操作も、同じ画面で行えます。",
    points: [
      "無料で使える。Windows・Mac・Linux に対応している",
      "拡張機能で、機能を足せる",
      "ターミナル（コマンドを打つ画面）を内蔵している",
      "Git の変更を、画面で確認できる（ソース管理）",
    ],
    inThisApp:
      "このポートフォリオのコードは、すべて VS Code で書きました。ターミナルで npm run dev や git push も実行しています。",
    terms: [
      { word: "エディター", meaning: "プログラムの文字を書くためのソフトのこと。" },
      { word: "拡張機能", meaning: "VS Code に機能を足す部品のこと。" },
      { word: "ターミナル", meaning: "コマンドを文字で入力して実行する画面のこと。" },
      { word: "ソース管理", meaning: "Git の変更を確認し、コミットなどを行う機能のこと。" },
    ],
    quizzes: [...VSCODE_QUIZZES, ...VSCODE_QUIZZES_2],
  },
  {
    slug: "vercel",
    name: "Vercel",
    category: "ツール",
    tagline: "Web アプリを、インターネットに公開するサービス",
    summary:
      "GitHub と連携すると、git push するだけで、自動でビルド（組み立て）と公開（デプロイ）をしてくれます。Next.js を作った会社のサービスなので、Next.js と相性がよいです。",
    points: [
      "GitHub のリポジトリを選ぶだけで、公開できる",
      "push するたびに、自動で再デプロイされる",
      "公開用の URL が、自動で発行される",
      "環境変数（コードに書きたくない設定）を、画面から登録できる",
      "個人の趣味の利用向けのプラン（Hobby）がある",
    ],
    inThisApp:
      "就活管理アプリと、言語学習アプリを公開しました。Supabase の接続情報は、Vercel の環境変数に登録しました。",
    terms: [
      { word: "デプロイ", meaning: "作ったアプリを、インターネットに公開すること。" },
      { word: "ビルド", meaning: "ソースコードを、公開できる形に組み立てること。" },
      { word: "環境変数", meaning: "パスワードや接続先など、コードに直接書きたくない設定のこと。" },
      { word: "ドメイン", meaning: "インターネット上の住所のこと。例：xxx.vercel.app" },
    ],
    quizzes: [...VERCEL_QUIZZES, ...VERCEL_QUIZZES_2],
  },
  {
    slug: "github",
    name: "GitHub",
    category: "ツール",
    tagline: "Git の履歴を置いて、共有・管理するサービス",
    summary:
      "ソースコードと変更の履歴（Git）を、インターネット上に保存するサービスです。コードのバックアップ、他の人との共同作業、ポートフォリオの公開に使います。リポジトリ（保管庫）という単位で管理します。",
    points: [
      "アプリ1つにつき、リポジトリ1つを作るのが基本",
      "Public（誰でも見られる）と Private（限られた人だけ）を選べる",
      "Issue で、やることや不具合を管理できる",
      "Pull Request で、変更の確認（レビュー）ができる",
      "README が、リポジトリの表紙になる",
    ],
    inThisApp:
      "2つのアプリのコードを、Public のリポジトリに置きました。README と devlog で、作った過程も公開しています。",
    terms: [
      { word: "リポジトリ", meaning: "コードと変更履歴を入れておく保管庫のこと。" },
      { word: "Public / Private", meaning: "誰でも見られるか、限られた人だけが見られるかの設定のこと。" },
      { word: "Issue", meaning: "やることや不具合を、記録して管理する機能のこと。" },
      { word: "Pull Request", meaning: "変更を取り込んでもらうための依頼のこと。レビューにも使う。" },
      { word: "README", meaning: "リポジトリの表紙になる、説明のファイルのこと。" },
    ],
    quizzes: [...GITHUB_QUIZZES, ...GITHUB_QUIZZES_2],
  },
  {
    slug: "claude",
    name: "Claude",
    category: "ツール",
    tagline: "Anthropic が開発した、AI アシスタント",
    summary:
      "文章で質問や依頼を送ると、設計の相談、コードの生成、エラーの原因調査、文章の下書きなどを手伝ってくれる AI です。便利ですが、答えが正しいとは限らないので、内容を確認して使います。",
    points: [
      "依頼の書き方で、答えの質が変わる（目的・環境・現状・要件を伝える）",
      "エラーが出たら、コマンド・エラー全文・該当のコードを伝える",
      "生成されたコードは、動作を確認し、理解してから採用する",
      "パスワードや Secret key、個人情報は貼らない",
    ],
    inThisApp:
      "設計の相談、コードの生成、エラーの原因調査に使いました。生成されたコードは、動作を確認し、内容を理解してから採用しました。",
    terms: [
      { word: "AI アシスタント", meaning: "質問や依頼に、文章で答えてくれる AI のこと。" },
      { word: "プロンプト", meaning: "AI に送る質問や指示の文章のこと。" },
      { word: "ハルシネーション", meaning: "AI が、もっともらしい誤りを答えてしまうこと。" },
      { word: "Claude Code", meaning: "ターミナルなどで使う、コーディング向けの Claude のこと。" },
    ],
    quizzes: [...CLAUDE_QUIZZES, ...CLAUDE_QUIZZES_2],
  },
  {
    slug: "nodejs",
    name: "Node.js",
    category: "ツール",
    tagline: "JavaScript をブラウザの外で動かす実行環境",
    summary:
      "もともとブラウザの中だけで動いていた JavaScript を、パソコンやサーバーで動かせるようにしたものです。Next.js などの開発ツールも Node.js の上で動くため、Web 開発では、最初にインストールします。npm というツールが付いてきます。",
    points: [
      "JavaScript を、ブラウザの外で実行できる",
      "npm で、他の人が作った部品（ライブラリ）を入れられる",
      "node -v で、バージョンを確認できる",
      "package.json に、使うライブラリを記録する",
    ],
    inThisApp:
      "npm run dev で開発用のサーバーを動かし、npm install で Supabase のライブラリを入れました。",
    terms: [
      { word: "実行環境", meaning: "プログラムを動かすための場所や仕組みのこと。" },
      { word: "npm", meaning: "ライブラリを入れて管理するツールのこと。" },
      { word: "ライブラリ", meaning: "便利な機能をまとめた、他の人が作った部品のこと。" },
      { word: "package.json", meaning: "使うライブラリや実行コマンドを記録するファイルのこと。" },
      { word: "node_modules", meaning: "インストールしたライブラリが入るフォルダーのこと。" },
    ],
    quizzes: [...NODEJS_QUIZZES, ...NODEJS_QUIZZES_2],
  },
  {
    slug: "git",
    name: "Git",
    category: "ツール",
    tagline: "ファイルの変更履歴を記録する、バージョン管理ツール",
    summary:
      "ファイルをいつ・どう変えたかを記録し、前の状態に戻せるようにする道具です。自分のパソコンの中で動き、GitHub と組み合わせると、インターネット上にも保存できます。",
    points: [
      "commit で、変更を履歴として記録する",
      "push で、履歴を GitHub に送る",
      "前の状態に戻したり、変更の違いを見たりできる",
      "ブランチで、作業を分けて進められる",
    ],
    inThisApp:
      "機能を1つ作るたびに、git add → git commit → git push を行い、履歴を残しました。",
    terms: [
      { word: "コミット", meaning: "変更を、メッセージ付きで履歴として記録すること。" },
      { word: "push", meaning: "記録した履歴を、GitHub に送ること。" },
      { word: "add", meaning: "次のコミットに含める変更を選ぶこと。" },
      { word: "ブランチ", meaning: "作業を分けて進めるための、履歴の枝のこと。" },
      { word: "clone", meaning: "GitHub のリポジトリを、自分のパソコンにコピーすること。" },
      { word: ".gitignore", meaning: "Git に載せないファイルを指定するファイルのこと。" },
    ],
    quizzes: [...GIT_QUIZZES, ...GIT_QUIZZES_2],
  },
  {
    slug: "supabase",
    name: "Supabase",
    category: "ツール",
    tagline: "PostgreSQL を手軽に使える、クラウドのデータベースサービス",
    summary:
      "データベース（データを整理して保管する倉庫）を、画面からすぐに作れるサービスです。裏側では PostgreSQL が動いていて、SQL でデータを扱えます。ログイン機能（Auth）も付いています。",
    points: [
      "Table Editor で、テーブルの中身を表のように見られる",
      "SQL Editor で、SQL を実行できる",
      "Auth で、ログイン機能を作れる",
      "RLS で、行ごとにアクセスを制限できる",
    ],
    inThisApp:
      "就活管理アプリで、companies と interview_notes の2つのテーブルに保存しました。ログインと RLS で、ユーザーごとにデータを分けました。",
    terms: [
      { word: "テーブル", meaning: "データを入れる表のこと。1件が行、項目が列。" },
      { word: "SQL", meaning: "データベースを操作するための言語のこと。" },
      { word: "主キー", meaning: "行を区別する、重複しない番号のこと。" },
      { word: "外部キー", meaning: "別のテーブルの行を指す番号のこと。" },
      { word: "RLS", meaning: "行ごとに、誰が読み書きできるかを決める仕組みのこと。" },
      { word: "publishable key", meaning: "ブラウザで使うことを前提にした、公開用のキーのこと。" },
      { word: "secret key", meaning: "強い権限を持つキーのこと。絶対に公開しない。" },
    ],
    quizzes: [...SUPABASE_QUIZZES, ...SUPABASE_QUIZZES_2],
  },
  {
    slug: "se-infra",
    name: "IT の基礎（SE とインフラエンジニアの違い）",
    category: "IT基礎",
    tagline: "IT の基本用語と、システムを「作る人」「動かし続ける人」の違い",
    summary:
      "システムエンジニア（SE）は、お客様の要望を聞いて、システムの仕組みを設計し、開発を進める役割です。インフラエンジニアは、システムが動く土台（サーバー、ネットワーク、クラウドなど）を作り、安定して動かし続ける役割です。会社によって、仕事の範囲は異なります。",
    points: [
      "SE：要件定義・設計・開発・テストなど、システムの中身を作る",
      "インフラ：サーバー・ネットワーク・クラウドの構築、運用、監視を行う",
      "どちらも必要で、協力して1つのシステムを動かす",
      "会社によって、役割の範囲は違う（SE がインフラも担当する場合もある）",
      "アプリ側と土台側の両方を知っていると、強みになる",
      "システム開発は、要件定義 → 設計 → 開発 → テスト → 運用・保守 の順に進むことが多い",
    ],
    inThisApp:
      "画面とデータの仕組みを作った部分は、SE の仕事に近い体験でした。Vercel や Supabase を設定して、公開・運用した部分は、インフラの仕事に近い体験でした。",
    terms: [
      { word: "要件定義", meaning: "お客様が何をしたいかを整理し、システムで実現することを決めること。" },
      { word: "設計", meaning: "システムの仕組みや画面、データの形を、作る前に決めること。" },
      { word: "サーバー", meaning: "サービスを提供するコンピューターのこと。" },
      { word: "ネットワーク", meaning: "コンピューター同士をつなぐ通信の仕組みのこと。" },
      { word: "クラウド", meaning: "インターネット経由で、サーバーなどを借りて使う仕組みのこと。" },
      { word: "運用・監視", meaning: "システムが止まらないよう、動きを見守り、管理すること。" },
      { word: "障害対応", meaning: "トラブルの原因を調べ、復旧させること。" },
      { word: "テスト", meaning: "作ったものが、要件どおり正しく動くか確かめること。" },
      { word: "保守", meaning: "完成後に、不具合の修正や改善を行うこと。" },
      { word: "クライアント", meaning: "サービスを使う側のこと。ブラウザなど。" },
      { word: "フロントエンド / バックエンド", meaning: "利用者が触れる画面の部分と、裏側の処理やデータの部分のこと。" },
      { word: "データベース", meaning: "データを整理して、保管・検索できる仕組みのこと。" },
      { word: "IP アドレス", meaning: "ネットワーク上の機器を区別する、住所のような番号のこと。" },
      { word: "HTTPS", meaning: "通信を暗号化して、安全にやりとりするための仕組みのこと。" },
      { word: "バックアップ", meaning: "故障や誤操作に備えて、データのコピーを別の場所に取っておくこと。" },
    ],
    table: {
      headers: ["項目", "システムエンジニア（SE）", "インフラエンジニア"],
      rows: [
        ["一言で", "システムを設計して、作る人", "システムが動く土台を作って、守る人"],
        ["主な仕事", "要件定義、設計、開発、テスト", "サーバーやネットワークの構築、運用、監視、障害対応"],
        ["扱うもの", "アプリケーション、データベースの設計", "サーバー、ネットワーク、クラウド、セキュリティ"],
        ["技術の例", "Java、C#、Python、SQL など", "Linux、ネットワーク、AWS・Azure などのクラウド"],
        ["家にたとえると", "間取りや設備を設計する人", "土地・基礎・電気や水道を整え、維持する人"],
        ["大切な力", "要望を整理する力、設計力", "安定して動かし続ける力、トラブル対応力"],
      ],
    },
    quizzes: [...SEINFRA_QUIZZES, ...SEINFRA_QUIZZES_2],
  },
];
