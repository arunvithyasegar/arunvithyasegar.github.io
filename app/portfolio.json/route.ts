import { buildAgentPortfolio } from '@/lib/agentPortfolio';
export const dynamic = 'force-static';
export function GET() {
  return Response.json(buildAgentPortfolio());
}
