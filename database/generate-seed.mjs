import fs from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';

function loadTsData(relPath, returnExpr) {
  let src = fs.readFileSync(new URL(relPath, import.meta.url), 'utf8');
  src = src.replace(/^import\s+[\s\S]*?from\s+['"].*['"];?\r?\n/gm, '');
  const jsCode =
    stripTypeScriptTypes(src).replace(/export\s+const\s+/g, 'const ') + `\nreturn ${returnExpr};`;
  return new Function(jsCode)();
}

const { HSK1_EXTRA_STAGES, HSK1_EXTRA_VOCAB, HSK1_EXTRA_LESSONS } = loadTsData(
  '../src/core/data/hsk1Extra.ts',
  '{ HSK1_EXTRA_STAGES, HSK1_EXTRA_VOCAB, HSK1_EXTRA_LESSONS }'
);

let currSrc = fs.readFileSync(new URL('../src/core/data/curriculum.ts', import.meta.url), 'utf8');
currSrc = currSrc.replace(/^import\s+[\s\S]*?from\s+['"].*['"];?\r?\n/gm, '');
const currJs =
  stripTypeScriptTypes(currSrc).replace(/export\s+const\s+/g, 'const ') +
  '\nreturn { STAGES, VOCAB_BANK, LESSONS };';

const { STAGES, VOCAB_BANK, LESSONS } = new Function(
  'HSK1_EXTRA_STAGES',
  'HSK1_EXTRA_VOCAB',
  'HSK1_EXTRA_LESSONS',
  currJs
)(HSK1_EXTRA_STAGES, HSK1_EXTRA_VOCAB, HSK1_EXTRA_LESSONS);

const esc = (s) => "'" + String(s).replace(/'/g, "''") + "'";
const jsonb = (v) => esc(JSON.stringify(v)) + '::jsonb';
const intArr = (arr) => 'ARRAY[' + arr.join(',') + ']::integer[]';
const txtArr = (arr) => (arr.length ? 'ARRAY[' + arr.map(esc).join(',') + ']::text[]' : "'{}'::text[]");

const lines = ['-- HánNgữGo — Seed Data (Generated from src/core/data/curriculum.ts)', ''];

lines.push('-- 1. STAGES');
for (const s of STAGES) {
  lines.push(
    `insert into public.stages (id, title, subtitle, badge_color, accent_bg, description, sort_order) values (${s.id}, ${esc(s.title)}, ${esc(s.subtitle)}, ${esc(s.badgeColor)}, ${esc(s.accentBg)}, ${esc(s.description)}, ${s.id}) on conflict (id) do update set title = excluded.title, subtitle = excluded.subtitle, badge_color = excluded.badge_color, accent_bg = excluded.accent_bg, description = excluded.description, sort_order = excluded.sort_order;`
  );
}

lines.push('', '-- 2. VOCAB ITEMS');
for (const v of Object.values(VOCAB_BANK)) {
  lines.push(
    `insert into public.vocab_items (id, hanzi, pinyin, han_viet, meaning, tone_pattern, radicals, memory_tip, example_sentence) values (${esc(v.id)}, ${esc(v.hanzi)}, ${esc(v.pinyin)}, ${esc(v.hanViet)}, ${esc(v.meaning)}, ${intArr(v.tonePattern)}, ${jsonb(v.radicals)}, ${esc(v.memoryTip)}, ${jsonb(v.exampleSentence)}) on conflict (id) do update set hanzi = excluded.hanzi, pinyin = excluded.pinyin, han_viet = excluded.han_viet, meaning = excluded.meaning, tone_pattern = excluded.tone_pattern, radicals = excluded.radicals, memory_tip = excluded.memory_tip, example_sentence = excluded.example_sentence;`
  );
}

lines.push('', '-- 3. LESSONS');
for (const l of LESSONS) {
  lines.push(
    `insert into public.lessons (id, stage_id, sort_order, title, subtitle, duration_minutes, xp_reward, icon, situation_title, situation_context, dialogue, vocab_ids, write_target_hanzi, quizzes) values (${esc(l.id)}, ${l.stageId}, ${l.order}, ${esc(l.title)}, ${esc(l.subtitle)}, ${l.durationMinutes}, ${l.xpReward}, ${esc(l.icon)}, ${esc(l.situationTitle)}, ${esc(l.situationContext)}, ${jsonb(l.dialogue)}, ${txtArr(l.vocabIds)}, ${txtArr(l.writeTargetHanzi)}, ${jsonb(l.quizzes)}) on conflict (id) do update set stage_id = excluded.stage_id, sort_order = excluded.sort_order, title = excluded.title, subtitle = excluded.subtitle, duration_minutes = excluded.duration_minutes, xp_reward = excluded.xp_reward, icon = excluded.icon, situation_title = excluded.situation_title, situation_context = excluded.situation_context, dialogue = excluded.dialogue, vocab_ids = excluded.vocab_ids, write_target_hanzi = excluded.write_target_hanzi, quizzes = excluded.quizzes;`
  );
}

fs.writeFileSync(new URL('./seed.sql', import.meta.url), lines.join('\n') + '\n', 'utf8');
console.log(
  `Generated database/seed.sql: ${STAGES.length} stages, ${Object.keys(VOCAB_BANK).length} vocab, ${LESSONS.length} lessons.`
);
