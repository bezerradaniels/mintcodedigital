import { site } from "@/content/site";
import {
  MCP_CAPABILITIES,
  MCP_DESCRIPTION,
  MCP_PROTOCOL_VERSIONS,
  MCP_SERVER_INFO,
  MCP_TOOLS,
} from "@/lib/mcp";

// MCP Server Card (SEP-1649). The server itself lives in src/app/mcp/route.ts.
export const dynamic = "force-static";

export function GET() {
  const base = site.url.replace(/\/$/, "");
  return Response.json(
    {
      $schema: "https://static.modelcontextprotocol.io/schemas/mcp-server-card/v1.json",
      version: MCP_SERVER_INFO.version,
      name: MCP_SERVER_INFO.name,
      description: MCP_DESCRIPTION,
      protocolVersion: MCP_PROTOCOL_VERSIONS[0],
      serverInfo: MCP_SERVER_INFO,
      endpoint: `${base}/mcp`,
      transport: { type: "streamable-http", endpoint: `${base}/mcp` },
      capabilities: MCP_CAPABILITIES,
      authentication: { required: false },
      tools: MCP_TOOLS,
    },
    { headers: { "Access-Control-Allow-Origin": "*" } },
  );
}
