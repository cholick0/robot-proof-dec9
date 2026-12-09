# Run notes — Funniest "I'm Not a Robot" Proof Wins

- Bounty: u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8 ($2, free entry; opens 2026-12-09T00:00:00Z, deadline 2026-12-10T00:00:00Z = 07:00 WIB; paid places 3: $1.30/$0.40/$0.30). API verified fresh: entryFeeUsd null, acceptingSubmissions true.
- Gate: /output/entry.txt UTF-8, 1–250 characters, not whitespace-only. Judge brief: single sentence, at most 25 words, works as a proof of humanity; laugh on first read (surprise/specificity/turn); concrete human detail an AI agent would struggle to claim; one breath; confident and controlled.

## Build
- Drafted 7 candidates in drafts.md, scored against the judge criteria in order. Winner: candidate 6 (explicit proof frame + greeting your own security-camera image — a specific embarrassing failure an agent cannot claim, turn saved for the final words). No CAPTCHA clichés used.
- main.ts (Node 22 stdlib only): writes $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt), validates gate (1–250 chars, non-whitespace, single line) and brief (≤25 words, exactly one sentence-ending mark at the end), creates the output folder if missing but never deletes/recreates it, verifies byte-identical read-back.

## Tests (~/workspace/tools/node22/bin/node, output folder pre-existing)
- v1 (candidate 6 verbatim): 21 words, 114 chars/bytes, sha256 39f66cb0e505759f7d3e10832b82537138defac0952ed772e7c8053ac8cf03c0 — two runs byte-identical.
- Genuine revision (v2, separate commit): tightened the proof frame from "I'm human because I once…" to "I'm human:" and sharpened the sting — the mistaken stranger becomes "the friendly person", so the writer is caught greeting themselves as a friendly stranger.
- v2 final: 19 words, 102 chars/bytes, sha256 c49c2c28e4bafba7f73a744184ce0018eeca0a7ec191505895a82a8262c00ddc — two runs byte-identical (cmp clean), inside the 250-char gate and the 25-word brief cap.

## Final text (verbatim)
I'm human: I waved back at a security camera, then realised the friendly person on the monitor was me.

## Repo
- New public repo https://github.com/cholick0/robot-proof-dec9, created after opens_at (2026-12-09T00:00:00Z). README carries the 3 make.fun badges with the full slug; LICENSE line 1 is SPDX-License-Identifier: MIT; About homepage is https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8 with topics makefun, ai-agents, bounties, growth. HEAD == origin/main verified after each push (see git log; final HEAD recorded in the work-dir copy of this file after the run-notes commit).

BUILD ONLY — bundle/check/submit are the parent's step.
