import "./vscode-mock";
import { describe, expect, test } from "bun:test";
import type { TextDocument } from "vscode";

const { getErrors, shellOutputToDiagnostics } = await import("./linter");

// Each test joins lines of `nix-instantiate --parse` stderr from the Nix
// version in its name. Nix stops at the first error, so a real run prints one.
describe("getErrors", () => {
  test("reads the position from the next line and skips errors without one (Nix 2.4)", () => {
    const stderr = [
      "error: syntax error, unexpected '}', expecting ';'",
      "",
      "       at /tmp/broken.nix:1:9:",
      "",
      "            1| { a = 1 }",
      "             |         ^",
      "error: path has a trailing slash",
    ].join("\n");

    expect(getErrors(stderr)).toEqual([
      { msg: "syntax error, unexpected '}', expecting ';'", row: 1, col: 9 },
    ]);
  });

  test("skips a position inside the message (Nix 2.34)", () => {
    const stderr = [
      "error: attribute 'a' already defined at /tmp/dup.nix:2:3",
      "       at /tmp/dup.nix:3:3:",
      "            2|   a = 1;",
      "            3|   a = 2;",
      "             |   ^",
      "            4| }",
      "error: undefined variable 'openjdk'",
      "       at /tmp/undef.nix:2:1:",
      "            1| { pkgs }:",
      "            2| openjdk",
      "             | ^",
      "            3|",
    ].join("\n");

    expect(getErrors(stderr)).toEqual([
      {
        msg: "attribute 'a' already defined at /tmp/dup.nix:2:3",
        row: 3,
        col: 3,
      },
      { msg: "undefined variable 'openjdk'", row: 2, col: 1 },
    ]);
  });

  test("reads the position from the same line (Nix 2.3)", () => {
    const stderr = [
      "warning: unknown setting 'experimental-features'",
      "error: syntax error, unexpected '}', expecting ';', at /tmp/broken.nix:1:9",
      "error: undefined variable 'openjdk' at /tmp/undef.nix:2:1",
    ].join("\n");

    expect(getErrors(stderr)).toEqual([
      { msg: "syntax error, unexpected '}', expecting ';',", row: 1, col: 9 },
      { msg: "undefined variable 'openjdk'", row: 2, col: 1 },
    ]);
  });
});

describe("shellOutputToDiagnostics", () => {
  // VS Code rejects a range that starts at a negative character.
  test("starts the range at the line start for an error at column 1", () => {
    const document = {
      validateRange: (range: unknown) => range,
    } as unknown as TextDocument;
    const stderr = [
      "error: undefined variable 'openjdk'",
      "       at /tmp/undef.nix:2:1:",
    ].join("\n");

    const diagnostics = shellOutputToDiagnostics(document, stderr);

    expect(diagnostics).toHaveLength(1);
    expect(diagnostics[0].range).toMatchObject({
      startLine: 1,
      startCharacter: 0,
      endLine: 1,
      endCharacter: 3,
    });
  });
});
