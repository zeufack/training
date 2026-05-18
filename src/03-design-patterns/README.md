# Track 3 — Design Patterns

Idiomatic TypeScript implementations of the patterns most-asked in senior interviews. Two styles mixed in this folder:

- **Reference implementations** (Singleton, Factory, Observer, Strategy) — already implemented, used as worked examples.
- **TDD drills** (everything else) — stub `.ts` + complete `.test.ts`. Delete the `throw new Error("Not implemented")` lines and make the tests pass.

## Layout

```
creational/
├── singleton.ts        (reference)
├── factory.ts          (reference)
└── builder.ts          (TDD drill)
structural/
├── adapter.ts          (TDD drill)
├── decorator.ts        (TDD drill)
└── facade.ts           (TDD drill)
behavioral/
├── observer.ts         (reference)
├── strategy.ts         (reference)
├── command.ts          (TDD drill)
├── state.ts            (TDD drill)
└── chain-of-responsibility.ts (TDD drill)
modern/
└── dependency-injection.ts (TDD drill)
```

## When to mention each in an interview

| Pattern        | Use when…                                                                |
| -------------- | ------------------------------------------------------------------------ |
| Singleton      | Exactly one instance is required (e.g. config, logger, DB pool).         |
| Factory        | The exact concrete type to build is decided at runtime.                  |
| Builder        | An object has many optional fields or a complex construction protocol.   |
| Adapter        | A consumer expects interface A but you have an object exposing B.        |
| Decorator      | Behavior should be layered on without subclassing (HOFs, mixins, proxy). |
| Facade         | A subsystem is complex and clients only need a thin slice of it.         |
| Observer       | One-to-many event notification (pub/sub, reactive state).                |
| Strategy       | Algorithm should be swappable at runtime without conditionals.           |
| Command        | Requests need to be queued, logged, replayed, or undone.                 |
| State          | An object's behavior changes substantially based on internal state (FSM).|
| Chain of Resp. | A request walks a pipeline; any link may handle or short-circuit.        |
| DI Container   | Construction of dependencies should be inverted away from consumers.     |

## Patterns intentionally skipped (and why)

These are rarely asked in TS interviews; learn the names but defer implementation:

- **Bridge** — Composition usually does the job in TS.
- **Composite** — Trivially modeled as a recursive union type; no drill needed.
- **Flyweight** — Memory micro-optimization; uncommon outside game/render code.
- **Mediator** — In practice, often just an EventEmitter (see live-coding track).
- **Memento** — In TS, often just `structuredClone`; concept matters more than the form.
- **Template Method** — Inheritance-heavy; usually replaced by Strategy in TS.
- **Visitor** — Niche; discriminated unions + switch typically cover the need.
- **Interpreter** — Rarely asked; specialized to DSL work.
- **Prototype** — `Object.create` / `structuredClone` cover the modern need.
- **Abstract Factory** — Usually implemented as several Factories; reach for it on real need.

## Drill protocol

For each TDD pattern:

1. Open the `.ts` file. Read the header carefully — it states the requirements.
2. Open the matching `.test.ts` alongside. The tests are the spec.
3. Set a **20-minute** timer.
4. Replace each `throw new Error("Not implemented")` with a real implementation.
5. Watch `pnpm test` go green.
6. Re-implement the same pattern from a blank file the next day. Repetition builds the reflex.

## Anti-patterns worth raising in an interview

- Singleton hiding global mutable state (testability nightmare).
- "Manager" / "Helper" classes that just wrap a function.
- Inheritance trees where composition would do.
- Builder for objects with 2-3 fields (a plain object literal is fine).
- Strategy where a function parameter would suffice.
