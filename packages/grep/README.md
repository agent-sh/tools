# @avifen/harness-grep

ripgrep-backed content search with discriminated `output_mode`, regex-escape hints, and pagination.

Part of the [`@avifen/harness-*`](https://github.com/agent-sh/tools) monorepo — see the top-level README for architectural context and the full tool surface.

## Install

```sh
npm install @avifen/harness-grep
```

From the next npm release this package is `@avifen/harness-grep`. `@agent-sh/harness-grep` stays at its last published version, 0.9.2.

Requires Node ≥ 20.

## Usage

```ts
import { grep } from "@avifen/harness-grep";

const r = await grep(
  { pattern: "TODO", output_mode: "content", glob: "**/*.ts", context_before: 2, context_after: 2 },
  { cwd: process.cwd(), permissions: { roots: [process.cwd()], sensitivePatterns: [] } },
);
```

## Contract

The full contract — input shape, output discriminated-union, error codes, permission model, and acceptance tests — lives in [`agent-knowledge/design/grep.md`](https://github.com/agent-sh/tools/blob/main/agent-knowledge/design/grep.md). Changes to this package must stay in sync with that spec.

## License

MIT © Avi Fenesh
