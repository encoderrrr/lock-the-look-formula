import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One reusable AI video formula: same original character, same voice,
// every shot. Dense by design: the gate allows 1 to 1000 characters.
const TEXT = `LOCK THE LOOK: original Pip, 8, round freckled face, copper bob, teal hoodie, mustard scarf, 4-head proportions.
1 SHEET: front/side/back/3-4, 6 expressions, 4 poses, grey bg; lock hex/outfit/props. LoRA/adapter (20-30 crops) else 3 refs every shot; fixed seed+style.
2 SHOT: "[anchor]+[action/expression]+[shot, lens, move]+[place, time, key light]+[flat 2D, bold outline]; neg: morph, extra fingers, hair/outfit change." 3-5s; approve first+last stills.
3 CONTINUITY: same wardrobe/props/bg, eyeline, direction, light; match action, J/L-cut audio; redo shots failing face/hair/outfit vs sheet.
4 SOUND: one cloned voice (30s ref, fixed pitch/speed); dialogue first, animate to it, lip-sync, 0.3s pauses; ambience under, music -18dB, SFX on hits.
5 FINISH: best take; denoise/deflicker, inpaint hands/eyes, interpolate 24fps, upscale 1080p, palette grade; H.264 -14 LUFS.
FIX: drift=more ref weight, less motion; flicker=lock seed, shorten; lips=short lines, re-sync; muddy=relight, simplify bg.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const length = [...TEXT].length;
if (length < 1 || length > 1000 || TEXT.trim().length === 0) {
  throw new Error(`entry text must be 1-1000 characters, got ${length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
