import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "《鹏城属相局》1500章·去AI精修与连载续写总控台 | 舟记便民核算铺",
  description:
    "针对《鹏城属相局》前1000章进行深度去AI味精修与前后章钩子衔接，并从第1001章连载续写至第1500章（共15卷），每章围绕2500字随高潮张力动态波动。",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="bg-[#0D0F12] text-[#E8E4DC] antialiased selection:bg-[#D4A853]/30 selection:text-[#F4E8C1]">
        {children}
      </body>
    </html>
  );
}
