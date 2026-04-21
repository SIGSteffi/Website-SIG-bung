import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Intern",
  robots: { index: false, follow: false },
};

export default function InternLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <div className="bg-slate-50 min-h-screen">{children}</div>;
}
