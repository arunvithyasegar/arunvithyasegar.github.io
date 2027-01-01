export const feeds = {
  topstories: {
    label: 'Top discussions',
    prompt:
      'Which recurring problem or emerging technology deserves further research?',
  },
  showstories: {
    label: 'Show HN · Products and demos',
    prompt:
      'What problem is the builder solving, and how could you test a similar idea?',
  },
  askstories: {
    label: 'Ask HN · Community questions',
    prompt:
      'What unmet need appears here, and what customer interview could test it?',
  },
  archive: { label: 'Recent archive', prompt: 'Search all saved headlines.' },
} as const;
