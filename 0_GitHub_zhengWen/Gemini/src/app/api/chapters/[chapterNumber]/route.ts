import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { chapters } from "@/db/schema";
import { ensureDbInitialized } from "@/lib/db-init";
import {
  getChapterBlueprint,
  countNovelChars,
  applyDeAiOptimization,
} from "@/lib/pengcheng-world";
import { buildFullChapterProse } from "@/lib/pengcheng-chapters-seed";
import { eq } from "drizzle-orm";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ chapterNumber: string }> }
) {
  try {
    await ensureDbInitialized();
    const { chapterNumber: rawParam } = await context.params;
    const chapNum = Math.max(
      1,
      Math.min(1500, parseInt(rawParam, 10) || 1001)
    );

    const existing = await db
      .select()
      .from(chapters)
      .where(eq(chapters.chapterNumber, chapNum));

    let chapterRecord = existing[0];

    if (!chapterRecord) {
      const bp = getChapterBlueprint(chapNum);
      const prose = buildFullChapterProse(chapNum);
      const inserted = await db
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
          aiFlavorBefore: chapNum <= 1000 ? 82 : 70,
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
      chapterRecord = inserted[0];
    }

    const prevBlueprint =
      chapNum > 1 ? getChapterBlueprint(chapNum - 1) : null;
    const nextBlueprint =
      chapNum < 1500 ? getChapterBlueprint(chapNum + 1) : null;

    return NextResponse.json({
      chapter: chapterRecord,
      prevBlueprint,
      nextBlueprint,
    });
  } catch (error) {
    console.error("Error fetching chapter:", error);
    return NextResponse.json(
      { error: "读取或生成章节失败" },
      { status: 500 }
    );
  }
}

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ chapterNumber: string }> }
) {
  try {
    await ensureDbInitialized();
    const { chapterNumber: rawParam } = await context.params;
    const chapNum = Math.max(
      1,
      Math.min(1500, parseInt(rawParam, 10) || 1001)
    );
    const body = await req.json();

    const existing = await db
      .select()
      .from(chapters)
      .where(eq(chapters.chapterNumber, chapNum));

    const bp = getChapterBlueprint(chapNum);

    // If user requested climax-driven regeneration ("recalibrateByTension")
    if (body.action === "recalibrateByTension") {
      const newTension = Math.max(
        20,
        Math.min(100, Number(body.tensionScore ?? bp.tensionScore))
      );
      const prose = buildFullChapterProse(chapNum, newTension);

      if (existing.length === 0) {
        const inserted = await db
          .insert(chapters)
          .values({
            chapterNumber: chapNum,
            volumeNumber: bp.volumeNumber,
            title: body.title || bp.title,
            legacyAiTitle: bp.legacyAiTitle,
            mode: bp.mode,
            tensionScore: prose.tensionScore,
            pacingTier: prose.pacingTier,
            targetWordCount: prose.targetWordCount,
            actualWordCount: prose.actualWordCount,
            aiFlavorBefore: 81,
            aiFlavorAfter: 3,
            prevHookAnchor: body.prevHookAnchor || bp.prevHookAnchor,
            nextHookAnchor: body.nextHookAnchor || bp.nextHookAnchor,
            locationTag: body.locationTag || bp.locationTag,
            keyProps: body.keyProps || bp.keyProps,
            rawAiDraft: prose.rawAiDraft,
            polishedContent: prose.polishedContent,
            deAiTransformNotes: JSON.stringify(prose.deAiTransformNotes),
          })
          .returning();
        return NextResponse.json({ chapter: inserted[0] });
      } else {
        const updated = await db
          .update(chapters)
          .set({
            title: body.title || existing[0].title,
            tensionScore: prose.tensionScore,
            pacingTier: prose.pacingTier,
            targetWordCount: prose.targetWordCount,
            actualWordCount: prose.actualWordCount,
            prevHookAnchor: body.prevHookAnchor || existing[0].prevHookAnchor,
            nextHookAnchor: body.nextHookAnchor || existing[0].nextHookAnchor,
            locationTag: body.locationTag || existing[0].locationTag,
            keyProps: body.keyProps || existing[0].keyProps,
            polishedContent: prose.polishedContent,
            deAiTransformNotes: JSON.stringify(prose.deAiTransformNotes),
            updatedAt: new Date(),
          })
          .where(eq(chapters.chapterNumber, chapNum))
          .returning();
        return NextResponse.json({ chapter: updated[0] });
      }
    }

    // Standard save or De-AI polish of edited content
    const current = existing[0];
    const nextTitle = body.title ?? current?.title ?? bp.title;
    const nextTension = Number(
      body.tensionScore ?? current?.tensionScore ?? bp.tensionScore
    );
    const nextPrevHook =
      body.prevHookAnchor ?? current?.prevHookAnchor ?? bp.prevHookAnchor;
    const nextNextHook =
      body.nextHookAnchor ?? current?.nextHookAnchor ?? bp.nextHookAnchor;
    const nextLocation =
      body.locationTag ?? current?.locationTag ?? bp.locationTag;
    const nextProps = body.keyProps ?? current?.keyProps ?? bp.keyProps;

    let finalContent: string =
      body.polishedContent ??
      current?.polishedContent ??
      buildFullChapterProse(chapNum).polishedContent;

    let notes: string[] = [];
    let aiAfter = current?.aiFlavorAfter ?? 3;

    if (body.runDeAiPass) {
      const opt = applyDeAiOptimization({
        rawText: finalContent,
        chapterNumber: chapNum,
        title: nextTitle,
        tensionScore: nextTension,
        prevHookAnchor: nextPrevHook,
        nextHookAnchor: nextNextHook,
      });
      finalContent = opt.polishedText;
      notes = opt.notes;
      aiAfter = opt.aiFlavorAfter;
    } else if (current?.deAiTransformNotes) {
      try {
        notes = JSON.parse(current.deAiTransformNotes);
      } catch {
        notes = ["已完成人工修订并锁定前后章衔接锚点"];
      }
    }

    const actualWordCount = countNovelChars(finalContent);
    let pacingTier = current?.pacingTier ?? bp.pacingTier;
    if (nextTension < 52) pacingTier = "平缓铺垫";
    else if (nextTension < 68) pacingTier = "暗流推演";
    else if (nextTension < 84) pacingTier = "交锋拆穿";
    else pacingTier = "高潮掀桌";

    const targetWordCount = Math.max(
      2180,
      Math.min(3080, Math.round(2080 + (nextTension / 100) * 880))
    );

    if (!current) {
      const inserted = await db
        .insert(chapters)
        .values({
          chapterNumber: chapNum,
          volumeNumber: bp.volumeNumber,
          title: nextTitle,
          legacyAiTitle: bp.legacyAiTitle,
          mode: bp.mode,
          tensionScore: nextTension,
          pacingTier,
          targetWordCount,
          actualWordCount,
          aiFlavorBefore: 80,
          aiFlavorAfter: aiAfter,
          prevHookAnchor: nextPrevHook,
          nextHookAnchor: nextNextHook,
          locationTag: nextLocation,
          keyProps: nextProps,
          rawAiDraft: bp.legacyAiTitle,
          polishedContent: finalContent,
          deAiTransformNotes: JSON.stringify(notes),
        })
        .returning();
      return NextResponse.json({ chapter: inserted[0] });
    }

    const updated = await db
      .update(chapters)
      .set({
        title: nextTitle,
        tensionScore: nextTension,
        pacingTier,
        targetWordCount,
        actualWordCount,
        aiFlavorAfter: aiAfter,
        prevHookAnchor: nextPrevHook,
        nextHookAnchor: nextNextHook,
        locationTag: nextLocation,
        keyProps: nextProps,
        polishedContent: finalContent,
        deAiTransformNotes: JSON.stringify(notes),
        updatedAt: new Date(),
      })
      .where(eq(chapters.chapterNumber, chapNum))
      .returning();

    return NextResponse.json({ chapter: updated[0] });
  } catch (error) {
    console.error("Failed to update chapter:", error);
    return NextResponse.json(
      { error: "保存或精修章节失败" },
      { status: 500 }
    );
  }
}
