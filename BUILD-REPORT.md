# BUILD-REPORT — The Funniest Deadline Excuse

Bounty: `u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9` — one-liner text, 1–120 chars, entry writes `/output/entry.txt`. Pot $2 winner-takes-all, 1 paid place. Deadline 1 Dec 2026 13:00 UTC (20:00 WIB). Fee verified FREE (`entryFeeUsd: null`, 167 submissions, status open). No Indonesia theme.

## The entry

> My boss approved the draft, then archived it, then asked me why it was late — in the same email. (96 chars, 98 bytes)

## Generation

- `generate-all-models.py` on an 18-model subset (top performers from the all-models report + diversity): 8/18 models returned, 24 unique candidates. 10 models failed on router 429s (contention with a sibling builder's full-pool run + FreeLLMAPI blips). First full-pool run (118 models) was killed by timeout at ~1024s with zero output — subset + `setsid nohup` is the reliable route.
- Raw candidates were noisy (~5–10% scaffolding junk: meta-commentary lines, "(68 chars) - OK" suffixes, truncated fragments). Eyeballed + cleaned before ranking.
- Shortlist: 11 lines (9 generated + 2 my own).

## Ensemble pre-filter

`ensemble-judge.py` rank mode on the 11-line shortlist: **panel 0/5 kept** — qwen3.8-27b unstable top pick under reversal, gpt-oss-20b + ministral-8b-latest + command-r7b-12-2024 failed to return parseable rankings, llama-3.2-3b order-echo. Per SKILL.md a thin/empty panel is a valid result, never a reason to weaken the filter — fell back to own criteria scoring + GLM duels. **Ensemble pick: none. Own pick: Outlook Tuesday (#1).**

## Duels (glm-5.3-flash, `judge-call.py --priority high`, 2× position-swapped)

Opponent for the gate: the strongest visible field entry, lufiaq — "The printer jammed, so I opened it and found a Post-it from Carol, who quit in March: 'Run. Also, it's tray two.'" (113 chars).

| Duel | Matchup | Result | Margins |
|---|---|---|---|
| 1 | Outlook Tuesday vs snooze/HR (internal) | Outlook wins 2-0 | 3, 2 |
| 2 | Outlook Tuesday vs lufiaq | **lufiaq wins 2-0** | 4, 4 |
| 3 | Boss (N1) vs Wi-Fi trap (N2) (internal) | **split 1-1** | N2 3, N1 2 |
| 4 | Wi-Fi trap (N2) vs lufiaq | **lufiaq wins 2-0** | 3, 3 |
| 5 | Boss (N1) vs lufiaq | **lufiaq wins 2-0** | 3, 3 |

Judge's consistent diagnosis: lufiaq's line wins on a double detonation (horror warning "Run." → deadpan "it's tray two") + dense concrete detail (printer, Post-it, Carol, March, tray two). All three of our lines were judged "a smile, not a laugh" / "a familiar idea" / "a constructed riddle/wink". The snooze/HR line additionally failed C1 in one run (never connects to the deadline).

## Decision — GATE NOT CLEARED

First attempt + 2 additional iterations failed → STOP per the gate rule. The entry built is the best available line (boss, 96 chars — shortest of the finalists, strongest spoken-voice marks from the judge, named person + triple action + same-email kicker). **Build is prepared-only; NOT a submit recommendation.** A second judge was not run: GLM already failed the line 0-2, so no second-judge agreement could turn it into a pass.

## Build

- `main.ts`: Node, `$MAKEFUN_OUTPUT_DIR` (default `/output`), validates 1–120 chars, no trailing newline.
- Test run (repo read-only, output to scratch): exit 0, entry.txt 96 chars / 98 bytes, UTF-8, no trailing newline. Verified 30 Nov 2026.
- Repo: https://github.com/emasinves0-commits/deadline-excuse (About set: homepage = bounty URL, topic `makefun`).
- Push: sequential via `github_pat.py upload-file` (main.ts, README.md, LICENSE, .makefun/owner.json, BUILD-REPORT.md).
- Bundle: builder-bundle standard from a git mirror (workdir is not a git repo; local blob SHAs verified == remote first). Kit check MUST be 0 FAILED — result below.

## Bundle

- Bundle path: `~/workspace/makefun/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9-bundle.tar.gz`
- Bundle sha256: TBD (filled after bundling)
- Remote HEAD: TBD (filled after push)
- Kit check: TBD (filled after check)
