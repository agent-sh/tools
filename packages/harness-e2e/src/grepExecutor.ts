import { grep, grepToolDefinition } from "@avifen/harness-grep";
import type { GrepSessionConfig } from "@avifen/harness-grep";
import { formatToolError } from "@avifen/harness-core";
import type { OllamaTool } from "./ollama.js";
import type { ToolExecutor } from "./agent.js";

export function makeGrepExecutor(session: GrepSessionConfig): ToolExecutor {
  const tool: OllamaTool = {
    type: "function",
    function: {
      name: grepToolDefinition.name,
      description: grepToolDefinition.description,
      parameters: grepToolDefinition.inputSchema as unknown as Record<
        string,
        unknown
      >,
    },
  };
  return {
    tool,
    async execute(args) {
      const r = await grep(args, session);
      switch (r.kind) {
        case "files_with_matches":
        case "content":
        case "count":
          return r.output;
        case "error":
          return formatToolError(r.error);
      }
    },
  };
}
