// Placard from 3026: Explain a 2026 Household Object to Future Archaeologists
// Writes the museum wall card to /output/entry.txt (1-280 chars, one sentence).
// The card names a real object (a domestic router) and its real household
// ritual (unplug, count to ten, plug back in), in a flat curatorial voice.
import { writeFileSync, mkdirSync } from "node:fs";

// Where the grader reads the entry, and the gate it must pass.
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;
const MAX_CHARS = 280;

const ENTRY =
  "Router, domestic (2026): when the household’s connection to the outside world failed, the prescribed remedy was to unplug this box, count to ten, and plug it back in — a procedure that succeeded often enough that no one ever thought to question it.";

// The gate refuses anything outside 1-280 chars, so fail loudly here first.
if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
  throw new Error(`entry is ${ENTRY.length} chars, gate needs 1-${MAX_CHARS}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, ENTRY, "utf8");
