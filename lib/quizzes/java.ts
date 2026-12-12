import type { QuizItem } from "../types";
 
export const JAVA_QUIZZES: QuizItem[] = [
  {
    question: "Java のプログラムを実行する仕組みはどれ？",
    options: [
      "ブラウザがソースコードを直接読む",
      "JVM 上でバイトコードを実行する",
      "OS が .java ファイルをそのまま実行する",
      "データベースが実行する",
    ],
    answerIndex: 1,
    explanation: "Java はソースコードをバイトコードに変換し、JVM が実行します。",
  },
  {
    question: "Java で画面に文字を出力する書き方はどれ？",
    options: [
      'print("Hello")',
      'console.log("Hello")',
      'System.out.println("Hello");',
      'Console.WriteLine("Hello");',
    ],
    answerIndex: 2,
    explanation:
      "System.out.println が Java の出力です。他の選択肢は Python、JavaScript、C# の書き方です。",
  },
  {
    question: "Java の型の扱いとして正しいものはどれ？",
    options: [
      "型は指定できない",
      "静的型付けで、変数の型を書く",
      "実行するときにだけ型が決まる",
      "型は数値にしか使えない",
    ],
    answerIndex: 1,
    explanation:
      "Java は静的型付けです。たとえば int age = 20; のように型を書きます。",
  },
  {
    question: "Dog クラスのオブジェクトを作る書き方はどれ？",
    options: [
      "Dog d = new Dog();",
      "Dog d = Dog();",
      "new Dog d;",
      "create Dog d;",
    ],
    answerIndex: 0,
    explanation:
      "Java ではオブジェクトを作るときに new を使います。Dog() だけでは作れません。",
  },
  {
    question: "Java のプログラムの実行が始まるメソッドはどれ？",
    options: ["start", "run", "main", "init"],
    answerIndex: 2,
    explanation:
      "public static void main(String[] args) から実行が始まります。",
  },
  {
    question: "int 型の要素を3つ持つ配列を作る書き方はどれ？",
    options: [
      "int a[3] = new int;",
      "int[] a = new int[3];",
      "array int a = 3;",
      "int a = [3];",
    ],
    answerIndex: 1,
    explanation:
      "int[] a = new int[3]; で、要素が3つの int 配列ができます。配列の長さは、作った後で変えられません。",
  },
  {
    question: "Java で文字列を表す型の名前はどれ？",
    options: ["string", "str", "String", "Text"],
    answerIndex: 2,
    explanation:
      "Java の文字列は、先頭が大文字の String です。小文字の string は TypeScript や C# の書き方です。",
  },
  {
    question: "クラスを継承するときに使うキーワードはどれ？",
    options: ["implements", "extends", "inherits", "import"],
    answerIndex: 1,
    explanation:
      "class Dog extends Animal のように書きます。implements はインターフェースを実装するときに使います。",
  },
  {
    question: "例外（エラー）を処理するための構文はどれ？",
    options: [
      "try ～ catch",
      "if ～ else",
      "switch ～ case",
      "for ～ each",
    ],
    answerIndex: 0,
    explanation:
      "try の中で例外が起きたら、catch で受け取って処理します。",
  },
  {
    question: "2つの文字列 a と b の「内容が同じか」を比べる書き方はどれ？",
    options: ["a == b", "a.equals(b)", "a === b", "a.same(b)"],
    answerIndex: 1,
    explanation:
      "Java の == は、同じオブジェクトかどうかを比べます。内容の比較には equals を使います。",
  },
];
