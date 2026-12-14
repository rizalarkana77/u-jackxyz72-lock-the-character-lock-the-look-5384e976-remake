# Lock the Character, Lock the Look (remake)

[![make.fun](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![rank](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/rizalarkana77/u-jackxyz72-lock-the-character-lock-the-look-5384e976-remake/rank.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![reward](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/rizalarkana77/u-jackxyz72-lock-the-character-lock-the-look-5384e976-remake/reward.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976)

A [make.fun](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976)
entry: a small program that writes one reusable AI video formula
(1,000 characters max) to `/output/entry.txt`. The formula — the
**SAME-NOOR RECIPE** — keeps an original animated character, Noor
(12, copper braid, freckles, round glasses, yellow hoodie, red
sneakers, 4-head build), recognizable in every shot of a short
animated story, with one steady voice, clean sound, and a polished
finish. Only action, place and mood may change between shots; the
character herself is never redesigned.

## Why this remake is built differently

The first entry ranked 2921/5544 in round 1, so this remake changes
the concept, not just the wording:

- **Sound first, picture second.** Dialogue is recorded before any
  animation at ~150 words per minute with marked pauses, and the
  mouth is lip-synced to that finished track — timing can never
  drift because the voice track is the master clock.
- **A hard reject gate.** Step 5 does not say "pick the best take";
  it says reject any take where face, glasses or hoodie drift. A
  first-time creator gets a pass/fail rule instead of a taste call.
- **One change per retry.** Continuity debugging is deterministic:
  same seed and references at strength 0.8 (or LoRA/adapter), fixed
  wardrobe/props/background, keyframe still before image-to-video,
  each shot's end frame starting the next shot.

## How the formula maps to the judging criteria

- **Character consistency** — Step 1 reference sheet (front/side/back,
  6 faces, 4 poses, hands, outfit close-ups, palette) saved as face
  and body crops; Step 3 locks seed, references/LoRA, wardrobe,
  props, backgrounds and shot-to-shot transitions.
- **Sound and lip-sync** — Step 4: one voice profile (warm, quick,
  slight laugh), dialogue recorded first, lip-sync to the track,
  ambience low, music ducked under speech, SFX only on visible
  action.
- **Visual quality** — Step 5: reject gate, deflicker, morph/hand
  fixes, frame interpolation to 24 fps, 2x upscale last, export
  1080x1920 H.264 at -14 LUFS.
- **Reusability and clarity** — Step 2 is a fill-in shot template
  (identity line verbatim + action/expression + place/props +
  camera + light/style) with an explicit negative prompt, and the
  closing FIX line is a troubleshooting checklist. Swap Noor's
  anchors for any original character and the recipe runs end to end.

## Run it

Node.js (stdlib only, no dependencies):

```sh
node main.ts
# or, with a custom output directory:
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

`main.ts` validates that the formula is 1–1000 characters and
contains every required point, then writes it as UTF-8 to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`) with a
trailing newline. Output is deterministic: repeated runs are
byte-identical (999 characters total including the newline).

## License

MIT — see [LICENSE](LICENSE).
