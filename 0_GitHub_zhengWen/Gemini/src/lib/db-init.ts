import { db, pool } from "@/db";
import { volumes, chapters, deAiRules } from "@/db/schema";
import { INITIAL_VOLUMES, INITIAL_DE_AI_RULES } from "./pengcheng-world";
import { buildInitialSeedChapters } from "./pengcheng-chapters-seed";
import { count } from "drizzle-orm";

let isInitialized = false;

export async function ensureDbInitialized() {
  if (isInitialized) return;

  await pool.query(`
    CREATE TABLE IF NOT EXISTS volumes (
      id SERIAL PRIMARY KEY,
      volume_number INTEGER NOT NULL UNIQUE,
      volume_code TEXT NOT NULL,
      title TEXT NOT NULL,
      chapter_range_start INTEGER NOT NULL,
      chapter_range_end INTEGER NOT NULL,
      stage_type TEXT NOT NULL,
      core_conflict TEXT NOT NULL,
      climax_chapter INTEGER NOT NULL,
      climax_summary TEXT NOT NULL,
      continuity_bridge TEXT NOT NULL,
      avg_word_target INTEGER NOT NULL DEFAULT 2500,
      completed_chapters INTEGER NOT NULL DEFAULT 100
    );

    CREATE TABLE IF NOT EXISTS chapters (
      id SERIAL PRIMARY KEY,
      chapter_number INTEGER NOT NULL UNIQUE,
      volume_number INTEGER NOT NULL,
      title TEXT NOT NULL,
      legacy_ai_title TEXT NOT NULL,
      mode TEXT NOT NULL,
      tension_score INTEGER NOT NULL,
      pacing_tier TEXT NOT NULL,
      target_word_count INTEGER NOT NULL,
      actual_word_count INTEGER NOT NULL,
      ai_flavor_before INTEGER NOT NULL,
      ai_flavor_after INTEGER NOT NULL,
      prev_hook_anchor TEXT NOT NULL,
      next_hook_anchor TEXT NOT NULL,
      location_tag TEXT NOT NULL,
      key_props TEXT NOT NULL,
      raw_ai_draft TEXT NOT NULL,
      polished_content TEXT NOT NULL,
      de_ai_transform_notes TEXT NOT NULL,
      updated_at TIMESTAMP NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS de_ai_rules (
      id SERIAL PRIMARY KEY,
      category TEXT NOT NULL,
      bad_pattern TEXT NOT NULL,
      replacement_strategy TEXT NOT NULL,
      example_before TEXT NOT NULL,
      example_after TEXT NOT NULL,
      hit_count INTEGER NOT NULL DEFAULT 0,
      is_active BOOLEAN NOT NULL DEFAULT TRUE
    );
  `);

  const [{ value: volCount }] = await db.select({ value: count() }).from(volumes);
  if (volCount === 0) {
    await db.insert(volumes).values(INITIAL_VOLUMES).onConflictDoNothing();
  }

  const [{ value: chapCount }] = await db
    .select({ value: count() })
    .from(chapters);
  if (chapCount === 0) {
    const seedChapters = buildInitialSeedChapters();
    await db.insert(chapters).values(seedChapters).onConflictDoNothing();
  }

  const [{ value: ruleCount }] = await db
    .select({ value: count() })
    .from(deAiRules);
  if (ruleCount === 0) {
    await db.insert(deAiRules).values(INITIAL_DE_AI_RULES);
  }

  isInitialized = true;
}
