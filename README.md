[![make.fun · u-jackxyz72-lock-the-character-lock-the-look-5384e976](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![rank](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/encoderrrr/lock-the-look-formula/rank.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![reward](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/encoderrrr/lock-the-look-formula/reward.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976)

# Lock the Character, Lock the Look

An entry for make.fun's "Lock the Character, Lock the Look" bounty: https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976

## What it is

One reusable AI video formula (996 of the allowed 1000 characters) that keeps an original animated character, Pip, recognizable across scenes, shots, expressions and poses with one constant voice: a locked reference sheet and identity anchors, a slotted shot prompt template with a negative prompt, continuity rules (seed, reference images, LoRA/adapter, wardrobe, props, background, transitions), sound (cloned voice profile, dialogue-first timing, lip-sync, ambience, music, SFX), finishing QC (deflicker, inpainting, frame interpolation, upscale, export) and a troubleshooting checklist. Numbered steps with concrete defaults throughout, so a first-time creator can run it end to end.

## How it works

`main.ts` (Node 22, standard library only) writes the formula to `$MAKEFUN_OUTPUT_DIR/entry.txt` (defaulting to `/output`), deterministically, and fails rather than writing if the text is outside 1-1000 characters.

## Files

- `main.ts` — the entry program
- `README.md` — this file
- `LICENSE` — MIT
