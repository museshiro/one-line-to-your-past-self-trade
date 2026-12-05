// One Line to Your Past Self Before That Trade
// Writes exactly one line to /output/entry.txt — no network, no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Past me: you can buy SQUID at $2,861, but you can never sell it \u2014 in five minutes it's $0.0008, the devs are gone, and so is your $4,000.";

try {
  mkdirSync("/output", { recursive: true });
} catch {
  // /output may already exist; continue to the write.
}

try {
  writeFileSync("/output/entry.txt", LINE, "utf8");
} catch (err) {
  console.error("Failed to write /output/entry.txt:", err);
  process.exit(1);
}
