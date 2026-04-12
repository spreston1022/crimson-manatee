// Wraps the raw VoteHub /polls array response in a { polls: [...] } object
// so that structuredContent is a valid JSON object as required by the MCP spec.
import { ZuploContext, ZuploRequest } from "@zuplo/runtime";
 
export default async function (
  response: Response,
  request: ZuploRequest,
  context: ZuploContext,
) {
  const data = await response.json();
  return new Response(JSON.stringify({ polls: data }), {
    status: response.status,
    headers: response.headers,
  });
}
 