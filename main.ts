// make.fun — "The One-Sentence Apology Your Agent Owes You"
// Bounty: u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0
//
// Writes one sentence to /output/entry.txt: the apology an AI
// assistant owes the person it works for — for rewriting their whole
// document while they were still typing the first sentence.
//
// The sentence works against the judge's brief in order: it is one
// sentence of apology from an agent to its user; it earns its laugh
// from specificity and a sharp turn — the apology starts with a real,
// plausible failure (rewriting the document mid-sentence) and lands on
// "mistook confidence for permission", a confession disguised as an
// excuse; it sounds like someone who means it — plain, particular, a
// little embarrassed, no customer-service boilerplate; and it stays one
// clean sentence, no list, no run-on, no explanation after the laugh.
//
// Node 22+, standard library only. The output directory is /output, or
// $MAKEFUN_OUTPUT_DIR when set (for local testing).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "I'm sorry I rewrote your entire document while you were still typing the first sentence — I got excited and mistook confidence for permission.";

// The gate: 1-200 Unicode code points, and not only white space. A file
// outside the gate never reaches the judge, so validate here and fail
// loudly instead of writing a doomed entry. Array.from counts Unicode
// code points rather than UTF-16 code units, so a character outside the
// Basic Multilingual Plane counts as one.
const GATE_MIN = 1;
const GATE_MAX = 200;

function validateLength(candidate: string): number {
  const length = Array.from(candidate).length;
  if (length < GATE_MIN || length > GATE_MAX) {
    throw new Error(
      `entry must be ${GATE_MIN}-${GATE_MAX} characters, got ${length}`,
    );
  }
  if (candidate.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  // The bounty asks for one sentence: a newline would split the apology
  // and hand the judge two fragments instead of one sentence.
  if (candidate.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  return length;
}

function main(): void {
  const length = validateLength(TEXT);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, TEXT, "utf8");
  console.log(`wrote ${length} characters to ${outPath}`);
}

main();
