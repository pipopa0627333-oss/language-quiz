export type StudyCategory = "code" | "app" | "it";
 
export type CategoryInfo = {
  id: StudyCategory;
  emoji: string;
  title: string;
  subtitle: string;
  description: string;
};
 
export const CATEGORIES: CategoryInfo[] = [
  {
    id: "code",
    emoji: "💻",
    title: "コード勉強",
    subtitle: "プログラミング言語",
    description: "Java・C#・Python・JavaScript・TypeScript の特徴を知ろう",
  },
  {
    id: "app",
    emoji: "🛠️",
    title: "アプリ勉強",
    subtitle: "開発で使うツール",
    description: "VS Code・Vercel・GitHub・Claude・Node.js・Git・Supabase を学ぼう",
  },
  {
    id: "it",
    emoji: "🌱",
    title: "IT用語勉強",
    subtitle: "ITの基礎",
    description: "SE とインフラの違いなど、IT の基本用語を学ぼう",
  },
];
 
const EMOJI: Record<string, string> = {
  java: "☕",
  csharp: "🎯",
  python: "🐍",
  javascript: "✨",
  typescript: "🔷",
  vscode: "📝",
  vercel: "🚀",
  github: "🐙",
  claude: "🤖",
  nodejs: "🟢",
  git: "🌿",
  supabase: "⚡",
  "se-infra": "🏗️",
};
 
export function emojiOf(slug: string): string {
  return EMOJI[slug] ?? "📚";
}
