import type { Metadata } from "next";
import { Noto_Sans_Gujarati } from "next/font/google";
import "./globals.css";

export const metadata: Metadata = {
  title: "ગુજરાતી પ્રવાસી કલાત્મકતા",
  description:
    "સરદાર સરોવર ડેમ પર ફરતી કોલેજ યુવતીનું કલાત્મક પ્રતિનિધિત્વ."
};

const notoSansGujarati = Noto_Sans_Gujarati({
  subsets: ["gujarati", "latin"],
  weight: ["400", "500", "700"],
  display: "swap"
});

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="gu">
      <body className={notoSansGujarati.className}>{children}</body>
    </html>
  );
}
