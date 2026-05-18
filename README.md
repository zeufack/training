# TypeScript Senior Interview Training

A practice workspace targeting a **Pure TypeScript / Library** role. Four tracks, instant feedback, maximum-strict compiler.

## Setup

```bash
pnpm install
pnpm test           # vitest watch mode
pnpm test:run       # one-shot
pnpm test:types     # tsc --noEmit (type-only check)
pnpm test:all       # tsc + vitest
pnpm play <file>    # run a TS file ad-hoc via tsx
```

## Tracks

| Folder                    | What you drill                                                  |
| ------------------------- | --------------------------------------------------------------- |
| `src/01-type-challenges/` | Conditional/mapped types, `infer`, recursion in the type system |
| `src/02-algorithms/`      | Classic DSA implemented in TS with unit tests                   |
| `src/03-design-patterns/` | Creational / structural / behavioral, idiomatic in TS           |
| `src/04-live-coding/`     | `debounce`, `EventEmitter`, `Promise.all`, deep clone, etc.     |

Each exercise has a `*.ts` (problem) and `*.test.ts` (red/green target).
Type challenges use `Expect<Equal<A, B>>` helpers from `src/_utils/type-test.ts` — they fail at **compile time**, so `pnpm test:types` is your feedback loop there.

## Suggested 2-week plan

**Week 1 — fundamentals & muscle memory**
- Day 1–2: type challenges (easy → medium)
- Day 3–4: array/string algorithms + two-pointer / sliding window
- Day 5: tree/graph traversal (BFS, DFS, iterative + recursive)
- Day 6: design patterns — Singleton, Factory, Observer, Strategy
- Day 7: review weak spots, redo any failed exercises from memory

**Week 2 — depth & speed**
- Day 8–9: type challenges (hard) — `infer`, recursive types, template literal types
- Day 10: dynamic programming + classic interview problems
- Day 11: live-coding utilities (`debounce`, `throttle`, `EventEmitter`, `Promise.all`)
- Day 12: async patterns — cancellation, `AbortController`, retry, backoff
- Day 13: mock interviews — 45-min timed runs, no Stack Overflow
- Day 14: rest / shallow review

## Conventions

- One concept per file.
- Start each problem with a header comment: problem statement, constraints, examples.
- Write the test **first** when you can.
- For type-level work, prefer `Expect<Equal<…>>` over `as` casts.
- Keep solutions concise — interviewers value clarity over cleverness.

## Adding a new exercise

```
src/<track>/<topic>/<problem-name>.ts        # your solution
src/<track>/<topic>/<problem-name>.test.ts   # runtime tests (vitest)
# OR for type challenges:
src/01-type-challenges/<level>/<name>.ts     # solution + inline Expect<Equal<…>>
```
