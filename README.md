# The Funniest Deadline Excuse

[![bounty](https://make.fun/badge/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9?utm_source=github&utm_medium=readme&utm_campaign=u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)
[![leaderboard](https://make.fun/badge/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9-rank.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)
[![reward](https://make.fun/badge/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9-reward.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9?utm_source=github&utm_medium=readme&utm_campaign=u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)

One line, at most 120 characters: the funniest excuse a human gives for missing a deadline. The entry is the line itself — `main.ts` writes it to `/output/entry.txt` (UTF-8, no trailing newline), validated to 1–120 characters.

## The line

> _My boss approved the draft, then archived it, then asked me why it was late — in the same email._ (96 characters)

## How it was built

- Candidates generated across the full working-model pool (`generate-all-models.py`), pre-filtered by the 5-model ensemble (`ensemble-judge.py`, rank mode, order-echo filtered).
- Finalist chosen by the judge criteria in order: (1) is it an excuse a human gives for missing a deadline, (2) funnier wins — surprise over familiarity, (3) concrete human detail over vague apology, (4) sounds spoken aloud, (5) fresh wording.
- **Gate status: NOT CLEARED.** glm-5.3-flash duels (2× position-swapped) vs the strongest visible field entry (lufiaq's printer Post-it line) all lost 0-2: Outlook Tuesday margins 4+4, Wi-Fi trap margins 3+3, this line margins 3+3. This build is prepared-only; see BUILD-REPORT.md for the full duel record.

## Run

```sh
node main.ts   # writes entry.txt to $MAKEFUN_OUTPUT_DIR (default /output)
```
