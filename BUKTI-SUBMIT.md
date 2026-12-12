# Bukti Submit — Restart Required to Update: The Honest One

- Bounty: Restart Required to Update: The Honest One
- Slug: `u-bryanphan-restart-required-to-update-the-honest-one-38780de7`
- URL: https://make.fun/competitions/u-bryanphan-restart-required-to-update-the-honest-one-38780de7
- Gate: one line, maximum 199 characters (assumed)
- Previous Yono entry in this bounty: none (R1 field of 3,590 was judged without us)

## Final locked entry (106 characters)

> Restart required. With 40 tabs open, 'Later' means we'll wait until you stop typing, then call it consent.

## Selection evidence

- Cross-duel: won with score 24/25 (8-0)
- Re-duel: won 2-0
- Duplicate check: exact-phrase web search returned 0 matches

## Local test results (this build session)

Method: copied `main.ts` to a temp dir (`/tmp/restart-v1-test.0Mqu4m`) with
`/output` replaced by a temp output dir, then ran it twice with Node
(v24.22.1).

- Run 1: `wrote .../output/entry.txt (106 chars)`
- Run 2: `wrote .../output/entry.txt (106 chars)`
- `cmp run1.txt run2.txt`: identical (byte-for-byte)
- Output size: 106 bytes / 106 characters
- Output equals the exact locked entry text: yes
- Trailing newline in output: none
- sha256 of output (both runs):
  `ebe4c6d14719efa131aaf87e9b8a8da1b88a6dbd8f6ef631279cdd859549e4e5`
- Forbidden-pattern grep on `main.ts` (`eval`, `fetch`): 0 matches
- `main.ts` is Node-only (`node:fs` import, no Deno APIs), self-checks that
  the entry is non-blank, 1–199 characters, and a single line (throws
  otherwise), creates `/output`, and writes the entry to
  `/output/entry.txt` as UTF-8 with no trailing newline added.
