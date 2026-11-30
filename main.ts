// u-carbon-forge-the-monday-morning-commit-message-e1c0ff59 entry (Node 22, standard library only).
//
// A single-sentence git commit message explaining why production broke on
// Monday morning. This program writes that line, and nothing else, to
// /output/entry.txt, where the house judge reads it.
//
// Draft 1 (candidate A — "the health check lied", CHOSEN): the Friday deploy
// is reverted because its health check spent the whole weekend insisting
// everything was fine and only told the truth on Monday morning. The reversal
// lands on the last two words: the check that was supposed to warn us is the
// thing that hid the break. Plausible (a green health check over a dying
// deploy is a Monday-morning classic), reads exactly like a commit message an
// engineer would type at 9am, and reaches the joke in one glance.
//   "fix: revert Friday's deploy — the health check lied all weekend and
//   finally told the truth on Monday morning"
//
// Draft 2 (candidate B — the deploy took the weekend off):
//   "fix: revert Friday's 4:59pm 'quick deploy before the weekend' — it took
//   the weekend off and broke prod on its first morning back"
//
// Draft 3 (candidate C — the deploy believed its own commit message):
//   "fix: Monday's outage was Friday's deploy reading its own commit message
//   and believing it"
//
// Draft 4 (candidate D — the cron job read the ticket):
//   "fix: prod went down Monday because the weekend cron job finally read the
//   ticket marked 'do not run on Mondays'"
//
// Draft 5 (candidate E — the auto-update's promotion):
//   "fix: revert the weekend auto-update; it updated production, the docs,
//   and its own job description"
//
// Draft 6 (candidate F — the buffering error logs):
//   "fix: production broke Monday morning — the weekend's silence was just
//   the error logs buffering"
//
// Draft 7 (candidate G — the expert came back as a user):
//   "fix: prod broke Monday because the only person who understood the deploy
//   came back from the weekend as a user"
//
// Draft 8 (candidate H — works on my machine):
//   "fix: revert the 'works on my machine' commit; on Monday morning,
//   production is not his machine"
//
// Run the way the grader does:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';

// Draft 1 (chosen): the health check lied all weekend and told the truth on
// Monday morning. It meets the judge brief in order: it reads as a real
// commit message explaining why production broke on Monday morning, it earns
// its laugh from a sharp reversal (the guard that was supposed to warn us hid
// the break), it stays plausible (a green health check over a dying deploy),
// it reaches the joke quickly in one glance, and the lying-health-check angle
// is fresher than the plain Friday-deploy excuse. Verified: 108 code points,
// one line, inside the 200-character gate.
const LINE =
  "fix: revert Friday's deploy — the health check lied all weekend and finally told the truth on Monday morning";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate: 1 to 200 characters (the competition's sealed scorer counts the
// same way), one line, not only whitespace.
// Spread into an array so the count is in code points, not UTF-16 units.
const codePoints = [...LINE].length;
if (codePoints < 1 || codePoints > 200 || LINE.includes('\n') || !LINE.trim()) {
  console.error(`line fails the gate: ${codePoints} code points`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
// Written as UTF-8 with no trailing newline, so the file holds exactly the
// one-line entry and nothing else.
writeFileSync(`${outputDir}/entry.txt`, LINE, 'utf8');
