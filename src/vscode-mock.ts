import { mock } from "bun:test";

class Range {
  constructor(
    readonly startLine: number,
    readonly startCharacter: number,
    readonly endLine: number,
    readonly endCharacter: number,
  ) {}
}

class Diagnostic {
  source?: string;

  constructor(
    readonly range: Range,
    readonly message: string,
  ) {}
}

// Bun keeps one mock of a module for the whole test run, and a later mock
// cannot add exports to it. Every test file therefore imports this one, which
// holds what all the tested modules use from `vscode`.
mock.module("vscode", () => ({
  Diagnostic,
  Range,
  TextEdit: { replace: () => ({}) },
  window: { showErrorMessage: async () => undefined },
  workspace: { getWorkspaceFolder: () => undefined },
}));
