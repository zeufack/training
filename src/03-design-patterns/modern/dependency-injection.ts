/**
 * Dependency Injection (Container)
 *
 * Not strictly GoF, but ubiquitous in modern TypeScript codebases (NestJS,
 * tsyringe, etc.). The interview-relevant essence:
 *
 *  - Decouple a class from how its dependencies are CONSTRUCTED.
 *  - The CONSUMER receives ready-to-use instances; it does not new them up.
 *  - A container manages registration + resolution + lifetimes.
 *
 * Senior TS twists to be ready for:
 *  - Use a `Token<T>` so registration and resolution are TYPE-SAFE.
 *  - Support two lifetimes at minimum: 'singleton' and 'transient'.
 *  - Detect cycles in the dependency graph (a -> b -> a should throw).
 *
 * Drill task: implement `Container.register` and `Container.resolve`.
 *
 * Example:
 *   const LOGGER = token<Logger>('Logger');
 *   const USER_REPO = token<UserRepo>('UserRepo');
 *
 *   const c = new Container();
 *   c.register(LOGGER, () => new ConsoleLogger(), 'singleton');
 *   c.register(USER_REPO, (resolve) => new UserRepo(resolve(LOGGER)), 'transient');
 *
 *   c.resolve(USER_REPO);
 */

export interface Token<T> {
  readonly name: string;
  /** Phantom field — only used by the type system. */
  readonly _type?: T;
}

export function token<T>(name: string): Token<T> {
  return { name };
}

export type Lifetime = "singleton" | "transient";

export type Factory<T> = (resolve: <U>(token: Token<U>) => U) => T;

export class Container {
  register<T>(_token: Token<T>, _factory: Factory<T>, _lifetime?: Lifetime): void {
    throw new Error("Not implemented");
  }

  resolve<T>(_token: Token<T>): T {
    throw new Error("Not implemented");
  }
}
