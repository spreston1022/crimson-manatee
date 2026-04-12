// Wraps the raw VoteHub /subjects array response in a { subjects: [...] } object
// so that structuredContent is a valid JSON object as required by the MCP spec.
import { ZuploContext, ZuploRequest } from "@zuplo/runtime";
 
export default async function (
  response: Response,
  request: ZuploRequest,
  context: ZuploContext,
) {
  const data = await response.json();
  return new Response(JSON.stringify({ subjects: data }), {
    status: response.status,
    headers: response.headers,
  });
}
 