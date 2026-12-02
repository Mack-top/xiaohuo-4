import {
  pgTable,
  serial,
  integer,
  text,
  boolean,
  timestamp,
} from "drizzle-orm/pg-core";

export const volumes = pgTable("volumes", {
  id: serial("id").primaryKey(),
  volumeNumber: integer("volume_number").notNull().unique(),
  volumeCode: text("volume_code").notNull(),
  title: text("title").notNull(),
  chapterRangeStart: integer("chapter_range_start").notNull(),
  chapterRangeEnd: integer("chapter_range_end").notNull(),
  stageType: text("stage_type").notNull(), // "前千章·去AI精修卷" | "后五百章·连载续写卷"
  coreConflict: text("core_conflict").notNull(),
  climaxChapter: integer("climax_chapter").notNull(),
  climaxSummary: text("climax_summary").notNull(),
  continuityBridge: text("continuity_bridge").notNull(),
  avgWordTarget: integer("avg_word_target").notNull().default(2500),
  completedChapters: integer("completed_chapters").notNull().default(100),
});

export const chapters = pgTable("chapters", {
  id: serial("id").primaryKey(),
  chapterNumber: integer("chapter_number").notNull().unique(),
  volumeNumber: integer("volume_number").notNull(),
  title: text("title").notNull(),
  legacyAiTitle: text("legacy_ai_title").notNull(),
  mode: text("mode").notNull(), // "去AI精修" | "连载续写"
  tensionScore: integer("tension_score").notNull(), // 1-100
  pacingTier: text("pacing_tier").notNull(), // "平缓铺垫" | "暗流推演" | "交锋拆穿" | "高潮掀桌" | "余波归真"
  targetWordCount: integer("target_word_count").notNull(),
  actualWordCount: integer("actual_word_count").notNull(),
  aiFlavorBefore: integer("ai_flavor_before").notNull(),
  aiFlavorAfter: integer("ai_flavor_after").notNull(),
  prevHookAnchor: text("prev_hook_anchor").notNull(),
  nextHookAnchor: text("next_hook_anchor").notNull(),
  locationTag: text("location_tag").notNull(),
  keyProps: text("key_props").notNull(),
  rawAiDraft: text("raw_ai_draft").notNull(),
  polishedContent: text("polished_content").notNull(),
  deAiTransformNotes: text("de_ai_transform_notes").notNull(), // JSON string
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const deAiRules = pgTable("de_ai_rules", {
  id: serial("id").primaryKey(),
  category: text("category").notNull(),
  badPattern: text("bad_pattern").notNull(),
  replacementStrategy: text("replacement_strategy").notNull(),
  exampleBefore: text("example_before").notNull(),
  exampleAfter: text("example_after").notNull(),
  hitCount: integer("hit_count").notNull().default(0),
  isActive: boolean("is_active").notNull().default(true),
});

export type Volume = typeof volumes.$inferSelect;
export type NewVolume = typeof volumes.$inferInsert;
export type Chapter = typeof chapters.$inferSelect;
export type NewChapter = typeof chapters.$inferInsert;
export type DeAiRule = typeof deAiRules.$inferSelect;
export type NewDeAiRule = typeof deAiRules.$inferInsert;
