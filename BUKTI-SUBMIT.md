# Bukti — Restart Required

- Bounty: https://make.fun/competitions/u-bryanphan-restart-required-to-update-the-honest-one-38780de7
- Slug: `u-bryanphan-restart-required-to-update-the-honest-one-38780de7`
- Entry (106 chars, single line):

> Restart required. With 40 tabs open, 'Later' means we'll wait until you stop typing, then call it consent.

## Gates

- Blind duel: 24/25, 8-0
- Duplicate check: 0 exact matches
- Previous entry: none

## Local tests (this session)

Built clean-room in stages in this session:

1. `main.ts` v1 written (Node built-ins only, `node:fs`; writes exact text
   to `/output/entry.txt`; basic length self-check 1–199).
2. Test v1: copied to a temp dir with `/output` replaced by the temp path,
   ran with `node` — output exactly 106 bytes, exact match with the entry
   text, sha256 `ebe4c6d14719efa131aaf87e9b8a8da1b88a6dbd8f6ef631279cdd859549e4e5`.
3. `main.ts` edited to strengthen self-checks (exact-length gate 106,
   single-line gate, non-blank/no-edge-whitespace gate, clearer comments);
   entry text unchanged.
4. Test again, 2 runs: both byte-identical (`cmp` clean), each 106 bytes,
   exact match, single line, sha256
   `ebe4c6d14719efa131aaf87e9b8a8da1b88a6dbd8f6ef631279cdd859549e4e5` both runs.
