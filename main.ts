import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `MILO FORMULA: Milo and the Rain Lantern
CHARACTER LOCK: Milo, orange tabby, fur #E8862E, belly #F5C98A, eyes #3E7A4E, 1.5 heads tall, red collar #C0392B, lantern #FFD27A. Anchor: one approved Milo reference sheet; --cref on every still; check stills first, reject on drift. Seed 42 alone won't hold it.
SOUND LOCK: identity fixed: same rain, same 220 Hz hum; LEVELS ramp: rain bed -18 LUFS, hum -24 LUFS, piano 72 BPM. Dawn fade-out is the exception.
FIELDS: [LOCK][SHOT][LIGHT][SOUND][MOTION].
PIPELINE: Midjourney v6 (--ar 16:9 --cref ref 1024x576) → Pika 2.2 (5s, motion 3, ref 0.8) → CapCut (24 fps, H.264). Negative: no extra limbs, no text, no flicker.
1 RAINY STREET [wide][blue-grey][rain -18][dolly-in] Milo under awning.
2 ALLEY [low track][amber][rain -18, steps][track] puddles.
3 LANTERN [close-up][glow][hum swells][push-in] touches lantern.
4 GLOW WALK [medium][warm vs rain][piano rises][crane] walks home.
5 DAWN [wide static][sunrise gold][rain fades out][hold] lantern dims.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`Wrote ${entry.length} chars to ${join(outDir, "entry.txt")}`);
