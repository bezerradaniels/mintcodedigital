import { site } from "@/content/site";
import { handleMcpMessage } from "@/lib/mcp";

// Stateless MCP server (Streamable HTTP, JSON responses, no SSE). Public and read-only.
const MAX_BODY_CHARS = 16_384;

function originAllowed(request: Request): boolean {
  const origin = request.headers.get("origin");
  // Non-browser clients send no Origin. Browser requests must come from this site.
  if (!origin) return true;
  return origin === new URL(site.url).origin;
}

const rpcError = (status: number, code: number, message: string) =>
  Response.json({ jsonrpc: "2.0", id: null, error: { code, message } }, { status });

export async function POST(request: Request) {
  if (!originAllowed(request)) return rpcError(403, -32600, "Origin not allowed");

  const raw = await request.text();
  if (raw.length > MAX_BODY_CHARS) return rpcError(413, -32600, "Request too large");

  let message: unknown;
  try {
    message = JSON.parse(raw);
  } catch {
    return rpcError(400, -32700, "Parse error");
  }

  const response = handleMcpMessage(message);
  if (response === null) return new Response(null, { status: 202 });
  return Response.json(response);
}

const methodNotAllowed = () =>
  new Response(null, { status: 405, headers: { Allow: "POST" } });

export const GET = methodNotAllowed;
export const DELETE = methodNotAllowed;
