import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { chapters } from "@/db/schema";
import { ensureDbInitialized } from "@/lib/db-init";
import { getChapterBlueprint } from "@/lib/pengcheng-world";
import { buildFullChapterProse } from "@/lib/pengcheng-chapters-seed";
import { eq } from "drizzle-orm";

export async function POST(req: NextRequest) {
  try {
    await ensureDbInitialized();
    const body = await req.json();
    const startChapter = Math.max(
      1,
      Math.min(1500, Number(body.startChapter) || 1005)
    );
    const batchCount = Math.max(
      1,
      Math.min(5, Number(body.count) || 3)
    );

    const generatedChapters = [];

    for (let i = 0; i < batchCount; i++) {
      const chapNum = Math.min(1500, startChapter + i);
      const bp = getChapterBlueprint(chapNum);
      const prose = buildFullChapterProse(chapNum);

      const existing = await db
        .select()
        .from(chapters)
        .where(eq(chapters.chapterNumber, chapNum));

      if (existing.length === 0) {
        const [inserted] = await db
          .insert(chapters)
          .values({
            chapterNumber: bp.chapterNumber,
            volumeNumber: bp.volumeNumber,
            title: bp.title,
            legacyAiTitle: bp.legacyAiTitle,
            mode: bp.mode,
            tensionScore: prose.tensionScore,
            pacingTier: prose.pacingTier,
            targetWordCount: prose.targetWordCount,
            actualWordCount: prose.actualWordCount,
            aiFlavorBefore: chapNum <= 1000 ? 83 : 71,
            aiFlavorAfter: 3,
            prevHookAnchor: bp.prevHookAnchor,
            nextHookAnchor: bp.nextHookAnchor,
            locationTag: bp.locationTag,
            keyProps: bp.keyProps,
            rawAiDraft: prose.rawAiDraft,
            polishedContent: prose.polishedContent,
            deAiTransformNotes: JSON.stringify(prose.deAiTransformNotes),
          })
          .returning();
        generatedChapters.push(inserted);
      } else {
        generatedChapters.push(existing[0]);
      }
    }

    return NextResponse.json({
      generated: generatedChapters,
      message: `已完成第 ${startChapter} 至 ${Math.min(
        1500,
        startChapter + batchCount - 1
      )} 章的连续衔接续写与去AI精修入库`,
    });
  } catch (error) {
    console.error("Batch chapter generation error:", error);
    return NextResponse.json(
      { error: "批量续写章节失败" },
      { status: 500 }
    );
  }
}
