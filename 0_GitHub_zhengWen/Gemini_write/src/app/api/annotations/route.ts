import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { readerAnnotations } from "@/db/schema";
import { ensureDatabaseSeeded } from "@/lib/seed-db";
import { eq, desc } from "drizzle-orm";

export async function GET(request: NextRequest) {
  try {
    await ensureDatabaseSeeded();
    const { searchParams } = new URL(request.url);
    const chapterNum = searchParams.get("chapterNumber");

    const rows = chapterNum
      ? await db
          .select()
          .from(readerAnnotations)
          .where(eq(readerAnnotations.chapterNumber, Number(chapterNum)))
          .orderBy(desc(readerAnnotations.id))
      : await db
          .select()
          .from(readerAnnotations)
          .orderBy(desc(readerAnnotations.id))
          .limit(50);

    return NextResponse.json({ annotations: rows });
  } catch (error) {
    console.error("Failed to fetch annotations:", error);
    return NextResponse.json(
      { error: "Failed to fetch annotations" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await ensureDatabaseSeeded();
    const body = await request.json();
    const { chapterNumber, selectedText, noteContent, annotationType } = body as {
      chapterNumber: number;
      selectedText: string;
      noteContent: string;
      annotationType?: string;
    };

    if (!chapterNumber || !noteContent?.trim()) {
      return NextResponse.json(
        { error: "chapterNumber and noteContent are required" },
        { status: 400 }
      );
    }

    const [inserted] = await db
      .insert(readerAnnotations)
      .values({
        chapterNumber: Number(chapterNumber),
        selectedText: selectedText?.trim() || "（全章批注）",
        noteContent: noteContent.trim(),
        annotationType: annotationType || "note",
      })
      .returning();

    return NextResponse.json({ annotation: inserted });
  } catch (error) {
    console.error("Failed to create annotation:", error);
    return NextResponse.json(
      { error: "Failed to create annotation" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    await ensureDatabaseSeeded();
    const { searchParams } = new URL(request.url);
    const id = Number(searchParams.get("id"));
    if (!id) {
      return NextResponse.json({ error: "Missing id" }, { status: 400 });
    }
    await db.delete(readerAnnotations).where(eq(readerAnnotations.id, id));
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Failed to delete annotation:", error);
    return NextResponse.json(
      { error: "Failed to delete annotation" },
      { status: 500 }
    );
  }
}
