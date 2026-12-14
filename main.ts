// Lock the Character, Lock the Look — make.fun remake entry program.
// Writes one reusable AI video formula (1-1000 UTF-8 characters)
// to <MAKEFUN_OUTPUT_DIR or /output>/entry.txt. Node stdlib only.
// Remake concept: a sound-first recipe with a hard reject gate —
// record the voice before animating, and throw away any take where
// the character's face, glasses or hoodie drift.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA = `SAME-NOOR RECIPE—Noor,12:copper braid,freckles,round glasses,yellow hoodie,red sneakers,4-head build. Only action/place/mood change.
1 REFERENCE sheet:front/side/back,6 faces,4 poses,hands,outfit close-ups,palette;save face+body crops.
2 SHOT=[identity line verbatim]+[action/expression]+[place/props]+[camera size/angle/move,4s]+[light,flat 2D gouache]. Negative:new face/hair/outfit/colours,extra fingers,morphing,text,3D,photoreal.
3 LOCK:same seed+refs(.8)or LoRA/adapter all shots;fixed wardrobe/props/background;keyframe first,then image-to-video;end frame starts next shot;1 change/retry.
4 SOUND FIRST:one voice(warm,quick,slight laugh);record dialogue ~150wpm,mark pauses,lip-sync to track;ambience low,music ducked,SFX on action only.
5 FINISH:reject takes where face/glasses/hoodie drift;deflicker,fix morphs/hands,interpolate 24fps,upscale 2x last;1080x1920 H.264,-14 LUFS.
FIX:drift>stronger ref,calmer motion;outfit>close-up+negative;flicker>same seed,fewer cuts;lips>shorten,re-time.`;

const REQUIRED = [
  "SAME-NOOR",
  "REFERENCE",
  "SHOT=",
  "Negative",
  "LOCK",
  "seed",
  "LoRA",
  "SOUND FIRST",
  "lip-sync",
  "ambience",
  "FINISH",
  "reject",
  "deflicker",
  "interpolate",
  "upscale",
  "FIX",
];

function main(): void {
  const chars = [...FORMULA].length;
  if (chars < 1 || chars > 1000) {
    throw new Error(`formula must be 1-1000 characters, got ${chars}`);
  }
  if (FORMULA.trim().length === 0) {
    throw new Error("formula must not be only whitespace");
  }
  for (const key of REQUIRED) {
    if (!FORMULA.includes(key)) {
      throw new Error(`formula is missing required point: ${key}`);
    }
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const text = chars + 1 <= 1000 ? FORMULA + "\n" : FORMULA;
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
}

main();
