// Cost-Plus-One Marginal Bidder — a deterministic BotArena sealed-bid strategy.
//
// HOW IT CHOOSES A BID (short note, as the brief asks)
// ----------------------------------------------------
// Each moment is one line: `order size ceiling capacity seat`.
// The bot's cost for an order is 3 points per capacity unit (cost = 3 * size).
// A bid is only ever made when it is valid: strictly above cost, no higher
// than the order's price ceiling, and only when the order's size fits in the
// capacity the bot has left. Otherwise the answer is `pass`.
//
// When a valid bid exists the strategy bids cost + margin, where the margin
// is 1 point by default — the cheapest bid that still clears cost, which
// maximises the chance of being the lowest valid bid and winning the order.
// The margin grows by 1 point when capacity is scarce: if taking this order
// would leave less capacity than the number of orders still to come
// (capacity - size < 30 - order + 1), the bot cannot afford even one unit
// per remaining order, so it shades its bid up by a point, trading a little
// win probability for conserving scarce capacity for later orders. The bid
// is capped at the ceiling, so it can never exceed it.
//
// Seat matters only through the fixed tie rule (seat 1 wins equal bids):
// the floor bid cost + 1 is safe from either seat, since a tie at the floor
// is won from seat 1 and a bid one above cost is the lowest any rival can
// profitably beat from seat 2. No other seat adjustment is needed.
//
// Determinism: the bid is a pure function of the five numbers on the line.
// No randomness, no clock, no I/O beyond the input/output files, no state
// carried between lines. The same input file always produces the same
// output file, byte for byte.

import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, basename } from "node:path";

const COST_PER_UNIT = 3;
const TOTAL_ORDERS = 30;

// Pure function of one moment: returns "pass" or a bid as a string.
function decide(order: number, size: number, ceiling: number, capacity: number, _seat: number): string {
  const cost = COST_PER_UNIT * size;
  // No valid bid exists: the order does not fit, or the ceiling does not
  // clear the cost. Passing is the only correct move.
  if (size > capacity || ceiling <= cost) return "pass";
  const ordersLeft = TOTAL_ORDERS - order + 1; // including this order
  const capacityAfter = capacity - size;
  // Scarce capacity: taking this order leaves less than one unit per
  // remaining order, so shade the bid up by one point to conserve it.
  const margin = capacityAfter < ordersLeft ? 2 : 1;
  // min() keeps the bid at or below the ceiling; it stays above cost
  // because ceiling >= cost + 1 whenever we reach this line.
  const bid = Math.min(ceiling, cost + margin);
  return String(bid);
}

function main(): void {
  const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const inFiles = readdirSync(inputDir).filter((f) => f.endsWith(".in"));
  if (inFiles.length !== 1) {
    throw new Error(`expected exactly one .in file in ${inputDir}, found ${inFiles.length}`);
  }
  const inName = inFiles[0];
  const id = basename(inName, ".in");
  const text = readFileSync(join(inputDir, inName), "utf8");
  const lines = text.replace(/\r\n?/g, "\n").split("\n");
  // Drop trailing blank lines the format never carries mid-file, so a
  // trailing newline (or two) can never shift a moment's answer.
  while (lines.length > 1 && lines[lines.length - 1].trim() === "") lines.pop();
  const n = Number(lines[0]);
  const out: string[] = [];
  for (let i = 1; i <= n; i++) {
    const parts = lines[i].trim().split(/\s+/).map(Number);
    if (parts.length !== 5 || parts.some((v) => !Number.isFinite(v))) {
      out.push("pass"); // malformed moment: the only safe answer is pass
      continue;
    }
    const [order, size, ceiling, capacity, seat] = parts;
    out.push(decide(order, size, ceiling, capacity, seat));
  }
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, `${id}.out`), out.join("\n") + "\n", "utf8");
}

main();
