import { shipped } from './projects';
export const datasets = shipped
  .filter((project) => project.slug)
  .map((project) => ({
    slug: project.slug as string,
    title: project.title,
    question: project.question as string,
    source:
      project.slug === 'news-sentiment'
        ? 'News API headlines processed in the public notebook. Extraction dates, query coverage and licence details are not documented in this summary.'
        : 'UN Comtrade, HS 85 electrical machinery exports, India, 2016–2024. Inspect the notebook for extraction and transformation steps; the refresh date is not documented here.',
    method: project.approach as string,
    findings:
      project.slug === 'news-sentiment'
        ? 'The saved example figure contains 14 neutral, 4 negative and 2 positive headlines. This is a notebook sample, not a representative estimate of market sentiment.'
        : 'Saved notebook outputs compare export trends across countries over 2016–2024. They provide a starting point for concentration and volatility questions, rather than a forecast of future demand.',
    learned:
      project.slug === 'news-sentiment'
        ? 'A sentiment label becomes useful when it leads back to the underlying headline and context. Aggregation should support closer reading.'
        : 'An aggregate export total needs country and time comparisons before it can inform a market-prioritisation question.',
    limitations:
      project.slug === 'news-sentiment'
        ? 'TextBlob scores may miss context, irony and domain language. Query selection and source coverage affect the sample; media tone does not establish customer intent.'
        : 'Trade classifications, source coverage and the selected period affect interpretation. Historical exports do not establish demand, causality or investment returns.',

    code: project.link,
    dashboard: project.dashboard,
    updated:
      'Refresh date not documented. Treat the saved outputs as historical examples and check the source before relying on current values.',
  }));
