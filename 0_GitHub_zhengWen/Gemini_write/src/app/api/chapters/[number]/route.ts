import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { chapters, readerAnnotations } from "@/db/schema";
import { ensureDatabaseSeeded } from "@/lib/seed-db";
import { auditChapterText } from "@/lib/novel-engine";
import { eq, inArray, asc } from "drizzle-orm";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ number: string }> }
) {
  try {
    await ensureDatabaseSeeded();
    const { number: numStr } = await context.params;
    const chapterNum = Math.max(1, Math.min(1008, Number(numStr) || 1));

    const neighborNums = [chapterNum - 1, chapterNum, chapterNum + 1].filter(
      (n) => n >= 1 && n <= 1008
    );

    const [rows, annRows] = await Promise.all([
      db
        .select()
        .from(chapters)
        .where(inArray(chapters.chapterNumber, neighborNums)),
      db
        .select()
        .from(readerAnnotations)
        .where(eq(readerAnnotations.chapterNumber, chapterNum))
        .orderBy(asc(readerAnnotations.id)),
    ]);

    const current = rows.find((r) => r.chapterNumber === chapterNum);
    if (!current) {
      return NextResponse.json({ error: "Chapter not found" }, { status: 404 });
    }

    const prev = rows.find((r) => r.chapterNumber === chapterNum - 1) || null;
    const next = rows.find((r) => r.chapterNumber === chapterNum + 1) || null;
    const audit = auditChapterText(current.content);

    return NextResponse.json({
      chapter: current,
      audit,
      prevChapter: prev
        ? {
            chapterNumber: prev.chapterNumber,
            title: prev.title,
            closingHook: prev.closingHook,
          }
        : null,
      nextChapter: next
        ? {
            chapterNumber: next.chapterNumber,
            title: next.title,
            openingFrame: next.openingFrame,
          }
        : null,
      annotations: annRows,
    });
  } catch (error) {
    console.error("Failed to fetch chapter:", error);
    return NextResponse.json(
      { error: "Failed to fetch chapter" },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ number: string }> }
) {
  try {
    await ensureDatabaseSeeded();
    const { number: numStr } = await context.params;
    const chapterNum = Number(numStr);

    const body = await request.json();
    const { title, content, optimizationNotes, autoPolish } = body as {
      title?: string;
      content?: string;
      optimizationNotes?: string;
      autoPolish?: boolean;
    };

    const existingRows = await db
      .select()
      .from(chapters)
      .where(eq(chapters.chapterNumber, chapterNum));
    const current = existingRows[0];
    if (!current) {
      return NextResponse.json({ error: "Chapter not found" }, { status: 404 });
    }

    let nextContent = content ?? current.content;
    let nextNotes = optimizationNotes ?? current.optimizationNotes;

    if (autoPolish) {
      // Apply anti-AI template scrubbing rules
      nextContent = nextContent
        .replace(/首先，?/g, "")
        .replace(/其次，?/g, "")
        .replace(/综上所述，?/g, "")
        .replace(/就在这时，?/g, "")
        .replace(/与此同时，?/g, "")
        .replace(/不由得/g, "")
        .replace(/不禁/g, "")
        .replace(/显而易见，?/g, "")
        .replace(/总而言之，?/g, "")
        .replace(/不得不说，?/g, "")
        .replace(/不言而喻，?/g, "")
        .replace(/然而，/g, "可实际上，")
        .replace(/然而/g, "只是")
        .replace(/最后，/g, "到末了，")
        .replace(/最后/g, "最末");

      nextNotes = `${nextNotes} · [已执行去AI味深度润色：清理模板连接词与概括句]`;
    }

    const bodyOnly = nextContent.split("> **本章埋线说明")[0].trim();
    const cleanLines = bodyOnly
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => l && !l.startsWith("#") && !l.startsWith("---") && !l.startsWith("（第"));

    const openingFrame = cleanLines.slice(0, 2).join(" ") || current.openingFrame;
    const closingHook = cleanLines.slice(-2).join(" ") || current.closingHook;
    const audit = auditChapterText(nextContent);

    const [updated] = await db
      .update(chapters)
      .set({
        title: title ?? current.title,
        content: nextContent,
        wordCount: audit.wordCount,
        openingFrame,
        closingHook,
        optimizationNotes: nextNotes,
        antiAiScore: audit.score,
        shortParagraphCount: audit.shortParagraphCount,
        dialogueCount: audit.dialogueCount,
        updatedAt: new Date(),
      })
      .where(eq(chapters.chapterNumber, chapterNum))
      .returning();

    return NextResponse.json({
      chapter: updated,
      audit,
    });
  } catch (error) {
    console.error("Failed to update chapter:", error);
    return NextResponse.json(
      { error: "Failed to update chapter" },
      { status: 500 }
    );
  }
}
