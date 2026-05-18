/**
 * Strategy
 *
 * Define a family of algorithms, encapsulate each one, make them interchangeable.
 * In TS this is often just "a function parameter" — but a Strategy interface
 * is justified when there is state, configuration, or multiple methods.
 */

export interface SortStrategy<T> {
  sort(items: readonly T[]): T[];
}

export class AscendingSort implements SortStrategy<number> {
  sort(items: readonly number[]): number[] {
    return [...items].sort((a, b) => a - b);
  }
}

export class DescendingSort implements SortStrategy<number> {
  sort(items: readonly number[]): number[] {
    return [...items].sort((a, b) => b - a);
  }
}

export class Sorter<T> {
  constructor(private strategy: SortStrategy<T>) {}

  setStrategy(strategy: SortStrategy<T>): void {
    this.strategy = strategy;
  }

  sort(items: readonly T[]): T[] {
    return this.strategy.sort(items);
  }
}
