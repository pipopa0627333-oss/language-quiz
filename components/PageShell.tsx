import type { ReactNode } from "react";
 
type Props = {
  children: ReactNode;
};
 
export default function PageShell({ children }: Props) {
  return (
    <div className="min-h-screen bg-orange-50 text-stone-800">
      <main className="mx-auto max-w-3xl space-y-8 p-6 sm:p-8">{children}</main>
    </div>
  );
}
