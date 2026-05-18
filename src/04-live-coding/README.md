# Track 4 — Live Coding

The classic "implement this utility on a whiteboard" set. Each one is short, but the trick is to get the **types** and the **edge cases** right under pressure.

## Seeded utilities

| File                  | Common follow-ups to expect                                          |
| --------------------- | -------------------------------------------------------------------- |
| `debounce.ts`         | leading edge? cancel? flush? preserve return type?                   |
| `throttle.ts`         | leading vs trailing edge, RAF variant                                |
| `event-emitter.ts`    | typed event map, once, off-by-token, error isolation                 |
| `promise-all.ts`      | preserve tuple types, fail fast vs `allSettled`                      |
| `promise-pool.ts`     | concurrency limit, ordering                                          |
| `deep-clone.ts`       | cycles, Map/Set/Date/RegExp, typed array, prototype                  |
| `retry.ts`            | exponential backoff, jitter, AbortSignal                             |

## Drill tips

- Set a 20-minute timer per problem.
- After writing it, ask yourself: "what would a senior reviewer mark me down for?"
- Re-implement the next day from scratch — that's where the muscle memory comes from.
