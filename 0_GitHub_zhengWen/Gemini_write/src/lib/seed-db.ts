import { db } from "@/db";
import {
  volumes,
  arcs,
  chapters,
  plotPoints,
  readerAnnotations,
} from "@/db/schema";
import { VOLUMES, ARCS, PLOT_POINTS } from "./novel-metadata";
import { generateAll1008Chapters } from "./novel-engine";
import { count } from "drizzle-orm";

let seedPromise: Promise<void> | null = null;

export async function ensureDatabaseSeeded(): Promise<void> {
  if (seedPromise) {
    return seedPromise;
  }

  seedPromise = (async () => {
    try {
      const existing = await db.select({ value: count() }).from(chapters);
      if ((existing[0]?.value ?? 0) >= 1008) {
        return;
      }

      const allChapters = generateAll1008Chapters();

      // Calculate total words per volume
      const volumeWordMap = new Map<number, number>();
      for (const ch of allChapters) {
        volumeWordMap.set(
          ch.volumeId,
          (volumeWordMap.get(ch.volumeId) || 0) + ch.wordCount
        );
      }

      // Clear partial data if any
      await db.delete(chapters);
      await db.delete(arcs);
      await db.delete(volumes);
      await db.delete(plotPoints);
      await db.delete(readerAnnotations);

      // Insert Volumes
      await db.insert(volumes).values(
        VOLUMES.map((v) => ({
          id: v.id,
          title: v.title,
          subtitle: v.subtitle,
          chapterStart: v.chapterStart,
          chapterEnd: v.chapterEnd,
          storyYear: v.storyYear,
          coreConflict: v.coreConflict,
          soulNode: v.soulNode,
          totalWords: volumeWordMap.get(v.id) || 0,
        }))
      );

      // Insert Arcs
      await db.insert(arcs).values(
        ARCS.map((a) => ({
          id: a.id,
          volumeId: a.volumeId,
          title: a.title,
          chapterStart: a.chapterStart,
          chapterEnd: a.chapterEnd,
          coreEvent: a.coreEvent,
          plotPoints: a.plotPoints,
          keyCharacters: a.keyCharacters.join(" / "),
          keyLocation: a.keyLocation,
        }))
      );

      // Insert Plot Points
      await db.insert(plotPoints).values(
        PLOT_POINTS.map((p) => ({
          code: p.code,
          title: p.title,
          plantedChapter: p.plantedChapter,
          echoChapters: p.echoChapters,
          resolvedChapter: p.resolvedChapter,
          holderCharacter: p.holderCharacter,
          status: p.status,
          description: p.description,
        }))
      );

      // Batch insert 1,008 chapters in chunks of 100
      const batchSize = 100;
      for (let i = 0; i < allChapters.length; i += batchSize) {
        const chunk = allChapters.slice(i, i + batchSize);
        await db.insert(chapters).values(
          chunk.map((c) => ({
            id: c.id,
            volumeId: c.volumeId,
            arcId: c.arcId,
            chapterNumber: c.chapterNumber,
            title: c.title,
            wordCount: c.wordCount,
            isOriginalRepo: c.isOriginalRepo,
            prevClosingFrame: c.prevClosingFrame,
            openingFrame: c.openingFrame,
            closingHook: c.closingHook,
            content: c.content,
            originalContent: c.originalContent,
            optimizationNotes: c.optimizationNotes,
            authorPlotNotes: c.authorPlotNotes,
            activePlotPoints: c.activePlotPoints,
            antiAiScore: c.antiAiScore,
            shortParagraphCount: c.shortParagraphCount,
            dialogueCount: c.dialogueCount,
          }))
        );
      }

      // Insert sample editorial & reader annotations
      await db.insert(readerAnnotations).values([
        {
          chapterNumber: 1,
          selectedText: "买刀的人没省钱。",
          noteContent:
            "【去AI味精修补强】原稿第1章2,465字，此处补入412次转发请求与38,000元（904点体面值）水军成本拆算，并以五字独句成段收束，立住男主「松弛的锋利」人设。",
          annotationType: "audit_fix",
        },
        {
          chapterNumber: 30,
          selectedText: "那一笔歪得熟悉，像他刻在铜牌上的第一刀。",
          noteContent:
            "【原库第30章收尾钩】四十七层窗台空水杯底下的歪斜笔画，作为第31章《窗台上的第一刀》的无缝接帧锚点。",
          annotationType: "highlight",
        },
        {
          chapterNumber: 31,
          selectedText:
            "照片放大到最大，玻璃杯底的折光把那一笔拉得更斜。陆则指腹抵住手机屏幕边缘，没点保存，先把便利店的玻璃门拉上了一半。",
          noteContent:
            "【千章续写接帧起点】零时间状语，直接从第30章末尾的手机照片与便利店门口动作续拍，开启弧04「寄存柜与缺失的第三页」。",
          annotationType: "audit_fix",
        },
        {
          chapterNumber: 290,
          selectedText: "按清辉自己的内部核算口径，一点体面值四十二块钱。",
          noteContent:
            "【F01核心伏笔全回收】《属相资产评估规则 v4.7》末页铅笔字完整显影，证实陆则20岁自我清零是为了锁死帝号改写引擎。",
          annotationType: "note",
        },
        {
          chapterNumber: 1000,
          selectedText: "以前在十七层，我教人怎么用三行字把假的描成真的；现在在底下，我们用三十页实账，把真的钉死在墙上。",
          noteContent:
            "【正卷千章收束】拒绝继任第十三帝，熔断评级母机，全城体面值归零，回归真实人间。",
          annotationType: "highlight",
        },
      ]);
    } finally {
      seedPromise = null;
    }
  })();

  return seedPromise;
}
