// Feature usage stats (1.1.22, Kris 2026-12-27): which features and settings
// opted-in people use, so unused ones can go. One summary per install per day,
// counts only, every key and value from this fixed list. The site's Worker
// (worker/feature-stats.mjs) keeps this list plus the Pro values of version 2.0
// (PRO_ALLOWED below) and checks again.
//
// A summary: { day: "YYYY-MM-DD", host: "premiere"|"after-effects",
//   counts: [[key, value, n], ...] }  n = 1..MAX_COUNT
// key "action": what was done; "setting:<name>": the value used when captions
// were made; "changed": a setting that differs from the default then;
// "edit": a Captions tab action; "fail": the step that failed.

export const FEATURE_TEXT_VERSION = 1;
export const MAX_COUNT = 500;
export const MAX_PAIRS = 200;

export const BUILT_IN_PRESETS = ["Plain", "Bold Impact", "Beast Comic", "Karaoke Pill", "Karaoke", "Punch", "Podcast", "Minimal", "Glow",
  "Subtitle Box", "Clean Fade", "Gamer", "Serif Story", "Clean", "Typewriter", "Spring", "Rise", "Smooth"];
export const BUNDLED_FONTS = ["Anton", "Bangers", "DM Serif Display", "Inter", "Luckiest Guy", "Montserrat", "Impact"];

const BASE_ALLOWED = {
  action: ["generate", "transcribe_only", "apply_style", "fix_timing", "srt_import", "srt_add", "srt_discard", "srt_export",
    "captions_placed", "mode_switch", "bug_report_opened", "feature_request_opened", "preset_saved", "preset_imported", "preset_exported"],
  edit: ["tab_opened", "text", "line_break", "split", "merge", "start_here", "end_here", "find_replace", "update", "revert"],
  fail: ["transcribe", "draw", "place", "srt_read", "other"],
  "setting:model": ["turbo", "small", "base", "custom"],
  "setting:language": ["auto", "chosen"],
  "setting:mode": ["smooth", "editable"],
  "setting:preset": [...BUILT_IN_PRESETS, "own"],
  "setting:customized": ["yes", "no"],
  "setting:motion_blur": ["on", "off"],
  "setting:karaoke": ["on", "off"],
  "setting:highlight": ["color", "pill"],
  "setting:anim_in": ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13"],
  "setting:anim_out": ["0", "1", "2", "3", "4", "5"],
  "setting:case": ["as_spoken", "upper", "lower", "sentence"],
  "setting:font": [...BUNDLED_FONTS, "other"],
  "setting:track": ["above", "chosen"],
  "setting:check_transcript": ["on", "off"],
  "setting:source": ["speech", "srt"],
  changed: ["min_words", "max_words", "max_chars", "max_lines", "max_duration", "text_size", "position", "letter_spacing", "stroke",
    "shadow", "background", "strip_punctuation", "anim_duration", "anim_out_duration"],
};

// Sent by version 2.0 and newer only (Pro tools plus a few free 2.0 tools). Never key words, emojis, profile names,
// speaker names or license keys: which tool was used, and on/off style values.
export const PRO_ALLOWED = {
  action: ["word_emphasis_edit", "emoji_edit", "motion_tracking", "speaker_recognition", "speaker_assign", "batch_captions", "profile_saved", "profile_deleted",
    "every_format", "auto_zoom", "use_my_script", "community_preset_add",
    // Free tools that only version 2.0 sends.
    "check_words_next", "safe_zones_toggle"],
  "setting:word_emphasis": ["on", "off"],
  "setting:emoji": ["on", "off"],
  "setting:clean_up": ["on", "off"],
  "setting:translate_to": ["none", "en", "ar", "zh", "nl", "fr", "de", "hi", "id", "it", "pl", "pt", "ru", "es", "tr"],
  "setting:profile": ["on", "off"],
  "setting:pro_status": ["free_period", "trial", "paid", "none"],
  // Which captionsgen.com/presets look was added (its id with underscores). New ids must be added here.
  community_preset: ["yellow_punch", "challenge_energy", "red_box_hook", "tall_reveal", "podcast_clean", "two_voices", "lower_third_box", "arcade_bounce", "hype_emoji", "facecam_follow", "soft_vlog", "quiet_white", "serif_diary", "pink_pill", "sunset_karaoke", "lyric_rise", "explainer_navy", "cinematic_caps", "tutorial_focus", "walk_and_talk"],
};

export const ALLOWED = { ...BASE_ALLOWED, ...PRO_ALLOWED, action: [...BASE_ALLOWED.action, ...PRO_ALLOWED.action] };

const DAY = /^\d{4}-\d{2}-\d{2}$/;
// Keeps only allowed pairs, merges repeats, caps counts. Null when nothing valid is left.
export function cleanSummary(input) {
  if (!input || typeof input !== "object") return null;
  const day = typeof input.day === "string" && DAY.test(input.day) ? input.day : null;
  const host = input.host === "after-effects" ? "after-effects" : input.host === "premiere" ? "premiere" : null;
  if (!day || !host || !Array.isArray(input.counts)) return null;
  const merged = new Map();
  for (const item of input.counts.slice(0, MAX_PAIRS * 2)) {
    if (!Array.isArray(item) || item.length !== 3) continue;
    const [key, value, n] = item;
    if (typeof key !== "string" || typeof value !== "string" || !Object.hasOwn(ALLOWED, key) || !ALLOWED[key].includes(value)) continue;
    const count = Math.floor(Number(n));
    if (!Number.isFinite(count) || count < 1) continue;
    const id = key + "\u0000" + value;
    merged.set(id, Math.min(MAX_COUNT, (merged.get(id) || 0) + count));
  }
  if (!merged.size) return null;
  const counts = [...merged].slice(0, MAX_PAIRS).map(([id, n]) => { const [key, value] = id.split("\u0000"); return [key, value, n]; });
  return { day, host, counts };
}
