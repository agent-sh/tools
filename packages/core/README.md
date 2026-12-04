# @avifen/harness-core

Shared foundation for `@avifen/harness-*` tools — types, errors, permission policies, operation adapters.

Part of the [`@avifen/harness-*`](https://github.com/agent-sh/tools) monorepo — see the top-level README for architectural context and the full tool surface.

## What it is

This is a runtime-only dependency of every other harness tool. You typically don't import it directly — installing any `@avifen/harness-<tool>` package pulls it in.

## Install

```sh
npm install @avifen/harness-core
```

From the next npm release this package is `@avifen/harness-core`. `@agent-sh/harness-core` stays at its last published version, 0.9.2.

Requires Node ≥ 20.

## Usage

```ts
import { toolError, formatToolError, type PermissionPolicy } from "@avifen/harness-core";

const err = toolError("NOT_FOUND", "File not found", { meta: { path: "/x" } });
console.log(formatToolError(err)); // "Error [NOT_FOUND]: File not found"
```

## Contract

This is a foundation package; see the per-tool packages it supports for concrete contracts.

## License

MIT © Avi Fenesh
