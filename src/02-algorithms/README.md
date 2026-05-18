# Track 2 — Algorithms & Data Structures

Classic DSA, implemented in TS, tested with vitest. Organized as an **equivalence-partition map** — one canonical drill per technique class, so mastering each one transfers across the whole LeetCode catalog.

→ **Start here:** [`PARTITIONS.md`](./PARTITIONS.md) — the catalog of all 14 partitions.

Run: `pnpm test src/02-algorithms` (or `pnpm test` and let watch mode find them).

## What's in here

Two styles of file live side-by-side:

- **Reference implementations** (existing tracks: two-sum, binary-search, is-anagram, fibonacci, singly-linked-list, binary-tree). Working code + tests. Useful as worked examples.
- **TDD drills** (the new additions): a typed stub that throws `Not implemented`, plus a complete test suite that fails until you implement. Maximum drill value.

## Folder layout

```
arrays/          two-sum, binary-search, three-sum*, max-subarray*
strings/         is-anagram, longest-substring-no-repeat*
linked-list/     singly-linked-list (reverse, Floyd cycle)
trees/           binary-tree (DFS + BFS)
stack/           daily-temperatures*           (monotonic stack)
backtracking/    permutations*
dp/              fibonacci, house-robber*
graph/           number-of-islands*            (grid flood-fill)
design/          lru-cache*                    (hash + DLL)
```

`*` = TDD drill (stub, you implement).

## Workflow

1. Open [`PARTITIONS.md`](./PARTITIONS.md) — pick the partition you want to drill.
2. Open the canonical `.ts` file and its `.test.ts` side by side.
3. Set a **20-minute timer**.
4. Replace `throw new Error("Not implemented")` with real code.
5. `pnpm test <file>` → red → green.
6. Re-solve from a blank file the next day. That's where retention comes from.

## Interview-day checklist

- **Identify the partition first.** Name the technique class out loud before writing code.
- **State the brute force first**, then optimize. Make the trade-off explicit.
- **Announce time + space complexity** for every solution.
- **Edge cases:** empty input, single element, duplicates, all-negative, overflow.
- **Talk through the loop invariant.** Senior interviewers care about *why* the algorithm works, not just that it does.
