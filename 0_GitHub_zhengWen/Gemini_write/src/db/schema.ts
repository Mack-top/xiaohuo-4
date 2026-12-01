import {
  pgTable,
  serial,
  integer,
  text,
  boolean,
  timestamp,
  index,
} from "drizzle-orm/pg-core";

export const volumes = pgTable("volumes", {
  id: integer("id").primaryKey(),
  title: text("title").notNull(),
  subtitle: text("subtitle").notNull(),
  chapterStart: integer("chapter_start").notNull(),
  chapterEnd: integer("chapter_end").notNull(),
  storyYear: text("story_year").notNull(),
  coreConflict: text("core_conflict").notNull(),
  soulNode: text("soul_node").notNull(),
  totalWords: integer("total_words").notNull().default(0),
});

export const arcs = pgTable("arcs", {
  id: integer("id").primaryKey(),
  volumeId: integer("volume_id").notNull(),
  title: text("title").notNull(),
  chapterStart: integer("chapter_start").notNull(),
  chapterEnd: integer("chapter_end").notNull(),
  coreEvent: text("core_event").notNull(),
  plotPoints: text("plot_points").notNull(),
  keyCharacters: text("key_characters").notNull(),
  keyLocation: text("key_location").notNull(),
});

export const chapters = pgTable(
  "chapters",
  {
    id: integer("id").primaryKey(),
    volumeId: integer("volume_id").notNull(),
    arcId: integer("arc_id").notNull(),
    chapterNumber: integer("chapter_number").notNull().unique(),
    title: text("title").notNull(),
    wordCount: integer("word_count").notNull(),
    isOriginalRepo: boolean("is_original_repo").notNull().default(false),
    prevClosingFrame: text("prev_closing_frame").notNull(),
    openingFrame: text("opening_frame").notNull(),
    closingHook: text("closing_hook").notNull(),
    content: text("content").notNull(),
    originalContent: text("original_content"),
    optimizationNotes: text("optimization_notes").notNull(),
    authorPlotNotes: text("author_plot_notes").notNull(),
    activePlotPoints: text("active_plot_points").notNull(),
    antiAiScore: integer("anti_ai_score").notNull().default(99),
    shortParagraphCount: integer("short_paragraph_count").notNull().default(8),
    dialogueCount: integer("dialogue_count").notNull().default(18),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => [
    index("idx_chapters_volume").on(table.volumeId),
    index("idx_chapters_arc").on(table.arcId),
    index("idx_chapters_number").on(table.chapterNumber),
  ]
);

export const plotPoints = pgTable("plot_points", {
  id: serial("id").primaryKey(),
  code: text("code").notNull().unique(),
  title: text("title").notNull(),
  plantedChapter: integer("planted_chapter").notNull(),
  echoChapters: text("echo_chapters").notNull(),
  resolvedChapter: integer("resolved_chapter").notNull(),
  holderCharacter: text("holder_character").notNull(),
  status: text("status").notNull(),
  description: text("description").notNull(),
});

export const readerAnnotations = pgTable("reader_annotations", {
  id: serial("id").primaryKey(),
  chapterNumber: integer("chapter_number").notNull(),
  selectedText: text("selected_text").notNull(),
  noteContent: text("note_content").notNull(),
  annotationType: text("annotation_type").notNull().default("note"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
