import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { chapters } from "@/db/schema";
import { ensureDatabaseSeeded } from "@/lib/seed-db";
import { and, asc, eq, ilike, or } from "drizzle-orm";

export async function GET(request: NextRequest) {
  try {
    await ensureDatabaseSeeded();

    const { searchParams } = new URL(request.url);
    const volumeIdParam = searchParams.get("volumeId");
    const arcIdParam = searchParams.get("arcId");
    const searchParam = searchParams.get("search")?.trim() || "";
    const onlyRepoParam = searchParams.get("onlyRepo");

    const conditions = [];
    if (volumeIdParam && volumeIdParam !== "all") {
      conditions.push(eq(chapters.volumeId, Number(volumeIdParam)));
    }
    if (arcIdParam && arcIdParam !== "all") {
      conditions.push(eq(chapters.arcId, Number(arcIdParam)));
    }
    if (onlyRepoParam === "true") {
      conditions.push(eq(chapters.isOriginalRepo, true));
    } else if (onlyRepoParam === "false") {
      conditions.push(eq(chapters.isOriginalRepo, false));
    }

    if (searchParam) {
      const pattern = `%${searchParam}%`;
      conditions.push(
        or(
          ilike(chapters.title, pattern),
          ilike(chapters.content, pattern),
          ilike(chapters.activePlotPoints, pattern)
        )
      );
    }

    const rows = await db
      .select({
        id: chapters.id,
        volumeId: chapters.volumeId,
        arcId: chapters.arcId,
        chapterNumber: chapters.chapterNumber,
        title: chapters.title,
        wordCount: chapters.wordCount,
        isOriginalRepo: chapters.isOriginalRepo,
        openingFrame: chapters.openingFrame,
        closingHook: chapters.closingHook,
        activePlotPoints: chapters.activePlotPoints,
        antiAiScore: chapters.antiAiScore,
        shortParagraphCount: chapters.shortParagraphCount,
        dialogueCount: chapters.dialogueCount,
        content: searchParam ? chapters.content : chapters.openingFrame,
      })
      .from(chapters)
      .where(conditions.length > 0 ? and(...conditions) : undefined)
      .orderBy(asc(chapters.chapterNumber))
      .limit(searchParam ? 200 : 1010);

    const items = rows.map((r) => {
      let snippet = "";
      if (searchParam && r.content) {
        const idx = r.content.indexOf(searchParam);
        if (idx !== -1) {
          const start = Math.max(0, idx - 28);
          const end = Math.min(r.content.length, idx + searchParam.length + 42);
          snippet =
            (start > 0 ? "…" : "") +
            r.content.slice(start, end).replace(/\s+/g, " ") +
            (end < r.content.length ? "…" : "");
        }
      }
      return {
        id: r.id,
        volumeId: r.volumeId,
        arcId: r.arcId,
        chapterNumber: r.chapterNumber,
        title: r.title,
        wordCount: r.wordCount,
        isOriginalRepo: r.isOriginalRepo,
        openingFrame: r.openingFrame,
        closingHook: r.closingHook,
        activePlotPoints: r.activePlotPoints,
        antiAiScore: r.antiAiScore,
        shortParagraphCount: r.shortParagraphCount,
        dialogueCount: r.dialogueCount,
        snippet,
      };
    });

    return NextResponse.json({ chapters: items, total: items.length });
  } catch (error) {
    console.error("Failed to list chapters:", error);
    return NextResponse.json(
      { error: "Failed to list chapters" },
      { status: 500 }
    );
  }
}
