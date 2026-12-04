# @avifen/harness-batch

## 0.1.4

### Patch Changes

- 152b719: Publish under the `@avifen` npm scope. Every `@agent-sh/harness-*` package is now `@avifen/harness-*` with the same suffix, and the old names stay at their last published versions. Only the scope changes: update install lines and imports, the API is the same.
- Updated dependencies [152b719]
  - @avifen/harness-core@0.10.1

## 0.1.3

### Patch Changes

- Expose the target selector's object fields directly in the schema and give concrete recovery hints for invalid selectors. Explain routing for ordinary file inspection across workspaces. Keep all three strict target forms unchanged.

- Updated dependencies [73293c4]
  - @agent-sh/harness-core@0.9.2

## 0.1.2

### Patch Changes

- Updated dependencies
  - @agent-sh/harness-core@0.9.1

## 0.1.1

### Patch Changes

- a8796da: Use tinyglobby for batch directory matching instead of the unpatched braces dependency. Update the Pi extension type contract and optional peer to the maintained @earendil-works/pi-coding-agent 1.3 line, removing the deprecated Pi package and its vulnerable archive installer from development dependencies.
