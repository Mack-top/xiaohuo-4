import { NextResponse } from "next/server";
import { db } from "@/db";
import { volumes, chapters, deAiRules } from "@/db/schema";
import { ensureDbInitialized } from "@/lib/db-init";
import { asc } from "drizzle-orm";

export async function GET() {
  try {
    await ensureDbInitialized();

    const allVolumes = await db
      .select()
      .from(volumes)
      .orderBy(asc(volumes.volumeNumber));

    const storedChapters = await db
      .select()
      .from(chapters)
      .orderBy(asc(chapters.chapterNumber));

    const rules = await db
      .select()
      .from(deAiRules)
      .orderBy(asc(deAiRules.id));

    const totalActualWords = storedChapters.reduce(
      (sum, c) => sum + c.actualWordCount,
      0
    );
    const avgWordCount =
      storedChapters.length > 0
        ? Math.round(totalActualWords / storedChapters.length)
        : 2500;

    const avgAiBefore =
      storedChapters.length > 0
        ? Math.round(
            storedChapters.reduce((s, c) => s + c.aiFlavorBefore, 0) /
              storedChapters.length
          )
        : 80;
    const avgAiAfter =
      storedChapters.length > 0
        ? Math.round(
            storedChapters.reduce((s, c) => s + c.aiFlavorAfter, 0) /
              storedChapters.length
          )
        : 3;

    return NextResponse.json({
      volumes: allVolumes,
      chapters: storedChapters,
      deAiRules: rules,
      stats: {
        totalVolumes: 15,
        refinedVolumes: 10,
        continuedVolumes: 5,
        totalPlannedChapters: 1500,
        storedFullChaptersCount: storedChapters.length,
        avgWordCount,
        avgAiBefore,
        avgAiAfter,
      },
    });
  } catch (error) {
    console.error("Failed to load studio data:", error);
    return NextResponse.json(
      { error: "加载鹏城属相局总控台数据失败" },
      { status: 500 }
    );
  }
}
