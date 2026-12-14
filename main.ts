import { mkdirSync, writeFileSync } from "node:fs";
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
const formula = [
  "1) LOCK SHEET: reference image (front/side/3-4, neutral + 6 expressions) + anchors copied verbatim every prompt: face, hair, outfit, palette hex, proportions, signature prop.",
  "2) SHOT TEMPLATE: [anchors] + action + camera (lens, angle, move) + lighting + style + negative: 'different face, outfit change, extra fingers, text'.",
  "3) CONTINUITY: same seed family, reference image every generation, wardrobe/prop/background bible, last frame of shot N = first frame of N+1.",
  "4) VOICE/SOUND: one voice profile (30s sample, fixed pitch/pace), dialogue timed to lip-sync, music bed -18dB, SFX only on visible actions.",
  "5) QC: upscale 2x, interpolate 24fps, regenerate identity drift with stronger reference weight, export 1080x1920 H.264.",
  "6) FIX: face drifts -> raise reference weight; outfit changes -> anchors first; voice shifts -> reuse same sample."
].join(" ");
writeFileSync(`${out}/entry.txt`, formula + "\n", "utf8");
console.log(formula);
console.log("Character locked.");
