import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { chapters } from "@/db/schema";
import { ensureDatabaseSeeded } from "@/lib/seed-db";
import { VOLUMES } from "@/lib/novel-metadata";
import { asc, eq } from "drizzle-orm";

export async function GET(request: NextRequest) {
  try {
    await ensureDatabaseSeeded();
    const { searchParams } = new URL(request.url);
    const format = searchParams.get("format") || "txt";
    const volumeId = searchParams.get("volumeId") || "1";
    const chapterNum = searchParams.get("chapterNumber");
    const includeNotes = searchParams.get("includeNotes") === "true";

    if (chapterNum) {
      const rows = await db
        .select()
        .from(chapters)
        .where(eq(chapters.chapterNumber, Number(chapterNum)));
      const ch = rows[0];
      if (!ch) {
        return NextResponse.json({ error: "Chapter not found" }, { status: 404 });
      }
      const textOut = includeNotes
        ? ch.content
        : ch.content.split("> **本章埋线说明")[0].trim();

      return new NextResponse(textOut, {
        headers: {
          "Content-Type": "text/markdown; charset=utf-8",
          "Content-Disposition": `attachment; filename*=UTF-8''${encodeURIComponent(
            `第${String(ch.chapterNumber).padStart(4, "0")}章_${ch.title}.md`
          )}`,
        },
      });
    }

    const rows =
      volumeId === "all"
        ? await db.select().from(chapters).orderBy(asc(chapters.chapterNumber))
        : await db
            .select()
            .from(chapters)
            .where(eq(chapters.volumeId, Number(volumeId)))
            .orderBy(asc(chapters.chapterNumber));

    if (format === "html") {
      const volTitle =
        volumeId === "all"
          ? "《鹏城属相局》千章全本（第1–1008章）"
          : VOLUMES.find((v) => v.id === Number(volumeId))?.title || "《鹏城属相局》";

      const chaptersHtml = rows
        .map((r) => {
          const body = r.content.split("> **本章埋线说明")[0].trim();
          const paras = body
            .split(/\r?\n\r?\n/)
            .filter((p) => p.trim() && !p.trim().startsWith("#"))
            .map((p) => `<p>${p.trim().replace(/</g, "&lt;").replace(/>/g, "&gt;")}</p>`)
            .join("\n");
          return `<section class="chapter" id="c${r.chapterNumber}">
  <div class="ch-head">
    <h2>第 ${r.chapterNumber} 章　${r.title}</h2>
    <div class="meta">${r.wordCount} 字 · 去AI味 ${r.antiAiScore}分 · 伏笔 ${r.activePlotPoints}</div>
  </div>
  <div class="ch-body">${paras}</div>
</section>`;
        })
        .join("\n");

      const htmlDoc = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${volTitle} - 离线精校阅读页</title>
<style>
  :root{--bg:#faf8f4;--fg:#22201d;--mut:#8a8378;--line:#e3ddd2;--accent:#8a5a3b;}
  body{margin:0;background:var(--bg);color:var(--fg);font-family:"Songti SC","Noto Serif CJK SC",serif;font-size:17px;line-height:1.9;}
  header{position:sticky;top:0;background:var(--bg);border-bottom:1px solid var(--line);padding:12px 20px;display:flex;justify-content:space-between;align-items:center;}
  .wrap{max-width:760px;margin:0 auto;padding:24px 20px 100px;}
  .chapter{padding:32px 0;border-bottom:1px dashed var(--line);}
  .ch-head h2{margin:0 0 6px;font-size:22px;color:var(--fg);}
  .meta{font-size:13px;color:var(--mut);margin-bottom:18px;}
  .ch-body p{margin:0 0 1.1em;text-align:justify;}
</style>
</head>
<body>
<header>
  <strong>${volTitle}</strong>
  <span>共 ${rows.length} 章 · ${rows.reduce((a, b) => a + b.wordCount, 0).toLocaleString()} 字</span>
</header>
<main class="wrap">
${chaptersHtml}
</main>
</body>
</html>`;

      return new NextResponse(htmlDoc, {
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Content-Disposition": `attachment; filename*=UTF-8''${encodeURIComponent(
            `鹏城属相局_${volumeId === "all" ? "千章全本" : `第${volumeId}卷`}_阅读页.html`
          )}`,
        },
      });
    }

    const txtContent = rows
      .map((r) =>
        includeNotes
          ? r.content
          : r.content.split("> **本章埋线说明")[0].trim()
      )
      .join("\n\n========================================\n\n");

    const fileName =
      volumeId === "all"
        ? "鹏城属相局_千章全本_1008章.txt"
        : `鹏城属相局_第${String(volumeId).padStart(2, "0")}卷_正文.txt`;

    return new NextResponse(txtContent, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Content-Disposition": `attachment; filename*=UTF-8''${encodeURIComponent(fileName)}`,
      },
    });
  } catch (error) {
    console.error("Export failed:", error);
    return NextResponse.json({ error: "Export failed" }, { status: 500 });
  }
}
