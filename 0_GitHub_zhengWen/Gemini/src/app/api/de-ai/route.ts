import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { deAiRules } from "@/db/schema";
import { ensureDbInitialized } from "@/lib/db-init";
import {
  applyDeAiOptimization,
  getChapterBlueprint,
  countNovelChars,
} from "@/lib/pengcheng-world";
import { eq } from "drizzle-orm";

export async function POST(req: NextRequest) {
  try {
    await ensureDbInitialized();
    const body = await req.json();

    if (body.action === "addRule") {
      const { category, badPattern, replacementStrategy, exampleBefore, exampleAfter } =
        body;
      if (!badPattern || !replacementStrategy) {
        return NextResponse.json(
          { error: "请填写AI套话特征与替换策略" },
          { status: 400 }
        );
      }

      const [created] = await db
        .insert(deAiRules)
        .values({
          category: category || "高频AI套话清理",
          badPattern,
          replacementStrategy,
          exampleBefore: exampleBefore || badPattern,
          exampleAfter: exampleAfter || replacementStrategy,
          hitCount: 1,
          isActive: true,
        })
        .returning();

      return NextResponse.json({ rule: created });
    }

    if (body.action === "toggleRule") {
      const ruleId = Number(body.id);
      const isActive = Boolean(body.isActive);
      const [updated] = await db
        .update(deAiRules)
        .set({ isActive })
        .where(eq(deAiRules.id, ruleId))
        .returning();
      return NextResponse.json({ rule: updated });
    }

    // Default action: interactive De-AI rewrite + continuity bridge injection
    const chapNum = Math.max(
      1,
      Math.min(1500, Number(body.chapterNumber) || 1001)
    );
    const bp = getChapterBlueprint(chapNum);
    const rawText = String(body.rawText || "");
    const result = applyDeAiOptimization({
      rawText,
      chapterNumber: chapNum,
      title: bp.title,
      tensionScore: Number(body.tensionScore ?? bp.tensionScore),
      prevHookAnchor: bp.prevHookAnchor,
      nextHookAnchor: bp.nextHookAnchor,
    });

    return NextResponse.json({
      ...result,
      charCount: countNovelChars(result.polishedText),
      blueprint: bp,
    });
  } catch (error) {
    console.error("De-AI route error:", error);
    return NextResponse.json(
      { error: "执行去AI味精修操作失败" },
      { status: 500 }
    );
  }
}
