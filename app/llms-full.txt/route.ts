import { fullPortfolioMarkdown } from '@/lib/agentPortfolio';
export const dynamic = 'force-static';
export function GET() {
  return new Response(fullPortfolioMarkdown(), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
