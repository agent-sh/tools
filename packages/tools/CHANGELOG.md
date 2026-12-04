# @avifen/harness-tools

## 0.10.1

### Patch Changes

- 152b719: Publish under the `@avifen` npm scope. Every `@agent-sh/harness-*` package is now `@avifen/harness-*` with the same suffix, and the old names stay at their last published versions. Only the scope changes: update install lines and imports, the API is the same.
- Updated dependencies [152b719]
  - @avifen/harness-core@0.10.1
  - @avifen/harness-read@0.10.1
  - @avifen/harness-write@0.10.1
  - @avifen/harness-grep@0.10.1
  - @avifen/harness-glob@0.10.1
  - @avifen/harness-bash@0.10.1
  - @avifen/harness-batch@0.1.4
  - @avifen/harness-webfetch@0.10.1
  - @avifen/harness-websearch@0.10.1
  - @avifen/harness-lsp@0.10.1
  - @avifen/harness-skill@0.10.1

## 0.10.0

### Minor Changes

- 8336c55: A server handle now names one server instance. An operation whose server died after the call got its handle, and was replaced by another call under the same language and root, no longer fails with `IO_ERROR` "not ready (state=starting)" or runs on the replacement: it gets `SERVER_CRASHED` with the old server's own reason. The client keeps the reasons of replaced servers for the 60s session backstop, at most 32 of them; past that, the call gets `SERVER_CRASHED` saying the server stopped after the call got its handle.

  Breaking: `ServerHandle` has a new required field, `instance`, set by the client that made the handle. An `LspClient` adapter that builds handles must set it; one that never replaces a server may use a fixed value.

- 339f9c0: Report a language server that exits instead of hanging on it. A request in flight when the server process exits now rejects at once with `LspServerExitedError`, which carries the exit code or signal and the last 4 KB of the server's stderr, and the `lsp` tool returns `SERVER_CRASHED` for that call. `ensureServer` rejects when the server exits, fails to spawn, breaks a pipe or answers `initialize` with an error during startup, and `initialize` is bounded by `DEFAULT_INITIALIZE_TIMEOUT_MS`, the 60s session backstop, which outlasts the 30s call budget (`initializeTimeoutMs` on `createSpawnLspClient` overrides it). The client now drains the server's stderr, so a server that writes a lot of it can no longer block. A server whose stdin breaks after startup is marked crashed and stopped, so the next call starts a new one instead of reusing a server that cannot be reached. A server whose stdout closes while it stays alive is retired the same way after a 2s grace. The call that finds a broken pipe now gets `SERVER_CRASHED` (`LspServerCrashedError`, the new base class of `LspServerExitedError`). `ensureServer` takes the call's signal, so the `lsp` tool's timeout covers a slow start; the server keeps starting and the next call gets `server_starting`. A start that fails after its call gave up is reported once to the next call as `SERVER_NOT_AVAILABLE`, with the exit code or signal and the stderr tail, or with the missed `initialize` bound. A call cancelled through the session signal now says so, and one whose signal is already aborted starts no server.

  Breaking: `ServerHandle.state` no longer includes `crashed`, which `ensureServer` never returned. Code that compares the state with `"crashed"`, or an `LspClient` adapter that returns it, no longer compiles; an adapter should throw `LspServerCrashedError` instead.

### Patch Changes

- Updated dependencies [50a93c3]
- Updated dependencies [8336c55]
- Updated dependencies [6ac8240]
- Updated dependencies [339f9c0]
- Updated dependencies [54140d3]
  - @agent-sh/harness-lsp@0.10.0

## 0.9.2

### Patch Changes

- Share canonical Batch and Grep schemas with the Pi extension so public field guidance and defaults stay aligned.

- 73293c4: Protect generated logs, spill files and metadata with private exclusive creation. Read background output through one file descriptor and parse search markup without repeated regular-expression backtracking. Support JSON-RPC 10's Node export and update dependencies while retaining Pi 1.3 host compatibility.
- Updated dependencies [73293c4]
  - @agent-sh/harness-core@0.9.2
  - @agent-sh/harness-bash@0.9.2
  - @agent-sh/harness-webfetch@0.9.2
  - @agent-sh/harness-websearch@0.9.2
  - @agent-sh/harness-lsp@0.9.2
  - @agent-sh/harness-batch@0.1.3
  - @agent-sh/harness-glob@0.9.2
  - @agent-sh/harness-grep@0.9.2
  - @agent-sh/harness-read@0.9.2
  - @agent-sh/harness-skill@0.9.2
  - @agent-sh/harness-write@0.9.2

## 0.9.1

### Patch Changes

- Updated dependencies
  - @agent-sh/harness-core@0.9.1
  - @agent-sh/harness-glob@0.9.1
  - @agent-sh/harness-lsp@0.9.1
  - @agent-sh/harness-skill@0.9.1
  - @agent-sh/harness-bash@0.9.1
  - @agent-sh/harness-batch@0.1.2
  - @agent-sh/harness-grep@0.9.1
  - @agent-sh/harness-read@0.9.1
  - @agent-sh/harness-webfetch@0.9.1
  - @agent-sh/harness-websearch@0.9.1
  - @agent-sh/harness-write@0.9.1

## 0.9.0

### Minor Changes

- a8796da: Use tinyglobby for batch directory matching instead of the unpatched braces dependency. Update the Pi extension type contract and optional peer to the maintained @earendil-works/pi-coding-agent 1.3 line, removing the deprecated Pi package and its vulnerable archive installer from development dependencies.
- c2aa8d6: Bump jsdom to 30. Node engines now `^22.22.2 || ^24.15.0 || >=26.0.0` for webfetch and the packages that depend on it (harness-tools, harness-web-mcp), matching jsdom 30 and its undici 8 dependency; Node 20 is no longer supported.

### Patch Changes

- Updated dependencies [a8796da]
- Updated dependencies [c2aa8d6]
  - @agent-sh/harness-batch@0.1.1
  - @agent-sh/harness-webfetch@0.9.0

## 0.8.1

### Patch Changes

- Updated dependencies [f233528]
  - @agent-sh/harness-websearch@0.8.1
  - @agent-sh/harness-webfetch@0.8.1

## 0.8.0

### Patch Changes

- Updated dependencies [7d594f1]
  - @agent-sh/harness-websearch@0.8.0

## 0.7.1

### Patch Changes

- 008f1a6: Cap large shell and web fetch outputs to bounded previews while spilling full content to disk.

  WebFetch now returns a 64 KB head/tail preview for spilled raw responses and keeps default HTML output on the cleaned markdown path unless raw HTML is explicitly requested.

  Bash now renders capped stdout/stderr as head/tail previews, keeps the full log on disk, and steers capped curl/wget page output back to WebFetch for cleaned content.

- Updated dependencies [008f1a6]
  - @agent-sh/harness-bash@0.7.1
  - @agent-sh/harness-webfetch@0.7.1

## 0.7.0

### Patch Changes

- Updated dependencies [8158441]
  - @agent-sh/harness-websearch@0.7.0

## 0.6.0

### Minor Changes

- f9d7eca: Rename the MultiEdit tool's canonical name from `multiedit` to `multi_edit`, matching the `multiEdit` entry point and the snake_case convention of the other multi-word tool names (`bash_output`, `bash_kill`).

  **Deprecation, not removal** — the old spelling keeps working during a migration window:

  - `MULTIEDIT_TOOL_NAME` is now `"multi_edit"`; `multieditToolDefinition.name` follows it, so registries pick up the new name on upgrade.
  - The old spelling is still exported as `MULTIEDIT_TOOL_NAME_LEGACY` (`"multiedit"`, marked `@deprecated`).
  - New `isMultiEditToolName(name)` pure matcher accepts both spellings; new `normalizeMultiEditToolName(name)` maps both to the canonical name and emits a one-time `DeprecationWarning` per process when it sees the legacy one — use it at dispatch points (`warnLegacyMultiEditToolName()` is also exported directly).
  - The pi extension in `@agent-sh/harness-tools` now registers the tool as `multi_edit`.
  - Permission hooks now receive `tool: "multi_edit"` on **every** query a MultiEdit call makes — both the path fence and the fail-open read-before-mutate (`action: "write_unread"`) query. **This label changes as soon as you upgrade**: if your hook matches `tool === "multiedit"`, update it to `multi_edit` (or match via `isMultiEditToolName`) when upgrading.

  The `multiedit` spelling will be removed in a future major release. If you hardcode the tool name anywhere (registries, allowlists, permission hooks, log filters), migrate to `multi_edit` or match via `isMultiEditToolName`.

### Patch Changes

- Updated dependencies [f9d7eca]
  - @agent-sh/harness-write@0.6.0

## 0.4.0

### Minor Changes

- 9c3b9f5: Harness tool hardening — fixes for failure modes surfaced by real-model use.

  - **tools**: wire a shared per-process `InMemoryLedger` into the read and
    write/edit sessions. Previously neither session carried a ledger, so Read
    recorded nothing and every Edit/Write hit `NOT_READ_THIS_SESSION` and
    hard-denied — pushing models to fall back to `cat`/`sed` via Bash. The
    read-before-edit gate now works as designed.
  - **write**: preserve the file's original line endings (and BOM) on edit. Edits
    matched on CRLF→LF-normalized content but wrote the normalized (LF) bytes back,
    silently converting CRLF files to LF. Matching stays normalized; output keeps
    the file's convention.
  - **write**: the read-gate now fails open per Read spec D11 — a missing ledger
    entry asks the permission hook (deny only on explicit deny) or proceeds with a
    warning when no hook is wired, instead of a hard deny. `STALE_READ` stays hard.
  - **read**: read the file once for both content and sha256 (was reading twice);
    remove env-gated debug `console.error` from shipped source.
  - **grep**: add `fixed_strings` for literal search (ripgrep `-F`), skipping the
    regex compile-probe; `INVALID_REGEX` now points to it as the escape-free path.
  - **bash**: tool description steers stalling network calls (curl/wget) to
    `background: true` or an explicit client timeout, alongside servers/watchers.

### Patch Changes

- Updated dependencies [9c3b9f5]
  - @agent-sh/harness-read@0.4.0
  - @agent-sh/harness-write@0.4.0
  - @agent-sh/harness-grep@0.4.0
  - @agent-sh/harness-bash@0.4.0

## 0.3.0

### Minor Changes

- 3aac413: Add WebSearch and make `@agent-sh/harness-tools` the PI extension umbrella for the full tool surface.

### Patch Changes

- Updated dependencies [3aac413]
  - @agent-sh/harness-websearch@0.3.0

## 0.2.0

### Minor Changes

- 6dbe9b0: Initial public release.

  Nine standalone tools plus an umbrella, each with a full cross-language design spec, per-tool permission model, fail-closed hooks, and discriminated-union result shapes. Matching Rust ports ship under `crates/` and are validated against real LLM traces via the `packages/harness-e2e` harness.

  Included in this release:

  - `@agent-sh/harness-core` — shared types, errors, permissions, operation adapters
  - `@agent-sh/harness-read` — safe bounded file reading
  - `@agent-sh/harness-write` — atomic write + edit + multiedit with read-before-edit ledger
  - `@agent-sh/harness-grep` — ripgrep-backed search with discriminated output_mode
  - `@agent-sh/harness-glob` — file discovery by pattern
  - `@agent-sh/harness-bash` — shell with cwd-carry, timeouts, background jobs
  - `@agent-sh/harness-webfetch` — HTTP with SSRF defense and readability+markdown extraction
  - `@agent-sh/harness-lsp` — language-server operations with 1-indexed positions
  - `@agent-sh/harness-skill` — [Agent Skills](https://agentskills.io) activation
  - `@agent-sh/harness-tools` — umbrella re-export of every tool

### Patch Changes

- Updated dependencies [6dbe9b0]
  - @agent-sh/harness-core@0.2.0
  - @agent-sh/harness-read@0.2.0
  - @agent-sh/harness-write@0.2.0
  - @agent-sh/harness-grep@0.2.0
  - @agent-sh/harness-glob@0.2.0
  - @agent-sh/harness-bash@0.2.0
  - @agent-sh/harness-webfetch@0.2.0
  - @agent-sh/harness-lsp@0.2.0
  - @agent-sh/harness-skill@0.2.0
