// The funniest text your dog would send you.
//
// The dog does not do drama. The dog does paperwork. A bathroom door
// shut for four minutes is not a closed door; it is an incident, and
// incidents get logged, evidence gets buried in the yard, and the
// appeal hearing has a catering requirement.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARACTERS = 160;

const line =
  "hey. bathroom door was shut for four minutes. i've logged it as " +
  "abandonment. your left slipper is buried in the yard until your " +
  "appeal hearing. bring cheese.";

function checkLine(candidate: string): void {
  if (candidate.length === 0) {
    throw new Error("the dog sent nothing, which is unlike him");
  }
  if (candidate.length > MAX_CHARACTERS) {
    throw new Error(
      `line is ${candidate.length} characters, over the ${MAX_CHARACTERS} limit`,
    );
  }
  if (candidate.includes("\n") || candidate.includes("\r")) {
    throw new Error("one text, one line: no line breaks allowed");
  }
  if (candidate.trim() !== candidate) {
    throw new Error("the dog does not pad his messages with spaces");
  }
}

checkLine(line);

// The gate counts characters, but the file is UTF-8 bytes; make sure
// the two agree well enough that nothing was smuggled past the limit
// in multibyte clothing. This line is plain ASCII, so they must match.
const byteLength = Buffer.byteLength(line, "utf8");
if (byteLength !== line.length) {
  throw new Error("expected a plain-ASCII text from a plain-spoken dog");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
