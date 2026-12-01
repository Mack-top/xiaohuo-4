import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "《鹏城属相局》· 千章精校全本与去AI味创作中枢（1008章）",
  description:
    "基于 Mack-top/xiaohuo-4《鹏城属相局》正文与设定总纲，完成前30章去AI味精修与第31–1008章链式接帧续写，全书十卷101弧共281万字。",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="antialiased selection:bg-[#8a5a3b]/20 selection:text-[#8a5a3b]">
        {children}
      </body>
    </html>
  );
}
