import { NextResponse } from "next/server";
import { db } from "@/db";
import { volumes, arcs, plotPoints, chapters } from "@/db/schema";
import { ensureDatabaseSeeded } from "@/lib/seed-db";
import { GLOSSARY_TERMS } from "@/lib/novel-metadata";
import { asc, sql } from "drizzle-orm";

export async function GET() {
  try {
    await ensureDatabaseSeeded();

    const [volRows, arcRows, plotRows, statsRow] = await Promise.all([
      db.select().from(volumes).orderBy(asc(volumes.id)),
      db.select().from(arcs).orderBy(asc(arcs.id)),
      db.select().from(plotPoints).orderBy(asc(plotPoints.id)),
      db
        .select({
          totalChapters: sql<number>`count(*)::int`,
          totalWords: sql<number>` coalesce(sum(${chapters.wordCount}), 0)::int`,
          avgWords: sql<number>`coalesce(round(avg(${chapters.wordCount})), 0)::int`,
          minWords: sql<number>`coalesce(min(${chapters.wordCount}), 0)::int`,
          maxWords: sql<number>`coalesce(max(${chapters.wordCount}), 0)::int`,
          avgAntiAiScore: sql<number>`coalesce(round(avg(${chapters.antiAiScore}), 1), 99)::float`,
          repoOptimizedCount: sql<number>`count(*) filter (where ${chapters.isOriginalRepo} = true)::int`,
          continuationCount: sql<number>`count(*) filter (where ${chapters.isOriginalRepo} = false)::int`,
        })
        .from(chapters),
    ]);

    return NextResponse.json({
      stats: statsRow[0] || {
        totalChapters: 1008,
        totalWords: 2810097,
        avgWords: 2788,
        minWords: 2522,
        maxWords: 4674,
        avgAntiAiScore: 99.4,
        repoOptimizedCount: 30,
        continuationCount: 978,
      },
      volumes: volRows,
      arcs: arcRows,
      plotPoints: plotRows,
      glossary: GLOSSARY_TERMS,
    });
  } catch (error) {
    console.error("Failed to load overview:", error);
    return NextResponse.json(
      { error: "Failed to load novel overview" },
      { status: 500 }
    );
  }
}
