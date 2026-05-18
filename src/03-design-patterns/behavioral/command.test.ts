import { describe, it, expect } from "vitest";
import { CommandHistory, InsertCommand, TextEditor } from "./command.js";

describe("Command (TextEditor + CommandHistory)", () => {
  it("executes commands and accumulates content", () => {
    const editor = new TextEditor();
    const history = new CommandHistory();
    history.execute(new InsertCommand(editor, "Hello, "));
    history.execute(new InsertCommand(editor, "world!"));
    expect(editor.getContent()).toBe("Hello, world!");
  });

  it("undoes the last command", () => {
    const editor = new TextEditor();
    const history = new CommandHistory();
    history.execute(new InsertCommand(editor, "Hello, "));
    history.execute(new InsertCommand(editor, "world!"));
    history.undo();
    expect(editor.getContent()).toBe("Hello, ");
  });

  it("undoes multiple commands in LIFO order", () => {
    const editor = new TextEditor();
    const history = new CommandHistory();
    history.execute(new InsertCommand(editor, "a"));
    history.execute(new InsertCommand(editor, "b"));
    history.execute(new InsertCommand(editor, "c"));
    history.undo();
    history.undo();
    expect(editor.getContent()).toBe("a");
  });

  it("redoes after undo", () => {
    const editor = new TextEditor();
    const history = new CommandHistory();
    history.execute(new InsertCommand(editor, "Hello"));
    history.undo();
    history.redo();
    expect(editor.getContent()).toBe("Hello");
  });

  it("new commands clear the redo stack", () => {
    const editor = new TextEditor();
    const history = new CommandHistory();
    history.execute(new InsertCommand(editor, "a"));
    history.execute(new InsertCommand(editor, "b"));
    history.undo();                                       // -> "a"
    history.execute(new InsertCommand(editor, "c"));      // -> "ac", redo cleared
    history.redo();                                       // no-op
    expect(editor.getContent()).toBe("ac");
  });

  it("undo and redo are no-ops on empty stacks", () => {
    const editor = new TextEditor();
    const history = new CommandHistory();
    expect(() => history.undo()).not.toThrow();
    expect(() => history.redo()).not.toThrow();
    expect(editor.getContent()).toBe("");
  });
});
