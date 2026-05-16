import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  weight: ["400", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Escola Fácil ✨",
  description: "Aprenda qualquer assunto de forma divertida e inteligente!",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={nunito.variable}>
      <body className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-indigo-100">
        {children}
      </body>
    </html>
  );
}
