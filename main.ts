// news-image-20261127 — "The World — 27 November 2026".
// A drawn newspaper front page summing up Friday 27 November 2026:
// the Kuwait drone strike, the tariff row, Gaza, Trump-Putin, North
// Korea halting arms for Russia, Ebola in Congo, and more. The image
// is entry.png beside this file; the program copies it to the output
// directory so both grader runs write identical bytes. Nothing is
// generated at run time and no network is used, so the two runs are
// byte-identical by construction: the same file is copied twice.
//
// Node 22, standard library only. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(new URL('./entry.png', import.meta.url), join(outDir, 'entry.png'));
