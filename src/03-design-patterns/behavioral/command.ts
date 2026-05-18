/**
 * Command
 *
 * Encapsulate a request as an object — so it can be queued, logged, replayed,
 * or undone. Each command knows how to `execute()` and (optionally) `undo()`.
 *
 * Classic use cases:
 *  - Undo/redo stacks in editors
 *  - Macro recording, request queues, transactional batches
 *
 * Senior TS twists to be ready for:
 *  - Keep Command generic over the receiver — don't tightly couple to one.
 *  - Two stacks (undo + redo) — pushing a new command clears redo.
 *  - Be careful: `redo()` re-executes; don't double-push.
 *
 * Drill task: implement `TextEditor` (the receiver) and `CommandHistory`
 * (the invoker) so the test cases pass.
 */

export interface Command {
  execute(): void;
  undo(): void;
}

export class TextEditor {
  private content = "";

  insert(_text: string): void {
    throw new Error("Not implemented");
  }

  /** Remove `length` chars from the end. */
  removeFromEnd(_length: number): void {
    throw new Error("Not implemented");
  }

  getContent(): string {
    return this.content;
  }
}

export class InsertCommand implements Command {
  constructor(_editor: TextEditor, _text: string) {
    throw new Error("Not implemented");
  }
  execute(): void {
    throw new Error("Not implemented");
  }
  undo(): void {
    throw new Error("Not implemented");
  }
}

export class CommandHistory {
  /** Execute and push onto the undo stack; clear the redo stack. */
  execute(_command: Command): void {
    throw new Error("Not implemented");
  }

  /** Pop from undo, call undo(), push onto redo. No-op if undo stack is empty. */
  undo(): void {
    throw new Error("Not implemented");
  }

  /** Pop from redo, call execute(), push onto undo. No-op if redo stack is empty. */
  redo(): void {
    throw new Error("Not implemented");
  }
}
