import type { Metadata } from "next";
import "katex/dist/katex.min.css";
import "./globals.css";
import "./study.css";
import { StudyProvider } from "@/components/learning/StudyProvider";
import StudyShell from "@/components/learning/StudyShell";
export const metadata: Metadata = {
 title: "Quantoom | Quantum information",
 description: "Interactive bilingual lessons in linear algebra and quantum information, with worked examples, exercises and a circuit simulator.",
 icons: {icon:"/favicon.svg"}
};
export default function RootLayout({children}: {children:React.ReactNode}) {
 return <html lang="el"><body><StudyProvider><StudyShell>{children}</StudyShell></StudyProvider></body></html>;
}
