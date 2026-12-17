import { mkdirSync, writeFileSync } from "node:fs";

const entry = `COLD EMAIL FORMULA (fill the brackets)

Subject lines (pick one):
1. [Company]: quick idea for [pain]
2. [Name], 2 minutes on [outcome]?
3. [Competitor] does X - here is how [Company] can too

Opener (1-2 lines, personal):
Hi [Name] - saw [specific detail: post, launch, hire] and guessed [pain] is on your plate this quarter.

Value (1 line):
We help [similar company] get [measurable outcome] in [timeframe] without [common cost].

CTA (one clear ask):
Worth a 15-min call this [day] or [day]? If not, I will send a 3-line summary instead.

Follow-up (3 days later):
Hi [Name] - bumping this once: [one-line value], [one result]. Yes to a quick look?

Keep it under 120 words, one ask, no attachments.`;

if (entry.length === 0 || entry.trim().length === 0) {
  throw new Error("entry text is empty");
}
if (entry.length > 1000) {
  throw new Error(`entry text is ${entry.length} chars, exceeds 1000`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
