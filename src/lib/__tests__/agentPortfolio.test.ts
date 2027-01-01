import { describe, expect, it } from 'vitest';
import { caseStudies } from '@/data/caseStudies';
import profile from '@/data/profile.json';
import {
  agentIndexMarkdown,
  buildAgentPortfolio,
  fullPortfolioMarkdown,
} from '../agentPortfolio';
import { getAllPosts } from '../posts';

describe('public agent resources', () => {
  it('uses the same current identity and case-study limits as the website', () => {
    const data = buildAgentPortfolio();
    expect(data.name).toBe(profile.name);
    expect(data.currentRole?.title).toBe(profile.role);
    expect(data.caseStudies.map((item) => item.outputAndLimits)).toEqual(
      caseStudies.map((item) => item.result),
    );
    expect(
      data.contact.profiles.find((item) => item.name === 'Discord'),
    ).toMatchObject({
      username: 'escobar.8055',
      url: 'https://discord.com/users/782548161490321430',
    });
    expect(JSON.stringify(data)).not.toMatch(
      /birthDate|birthTime|apiKey|accessToken/,
    );
  });
  it('publishes only canonical sources and non-draft writing', () => {
    const data = buildAgentPortfolio();
    expect(data.writing).toHaveLength(
      getAllPosts().filter((post) => !post.draft).length,
    );
    for (const item of [
      ...data.caseStudies,
      ...data.projects,
      ...data.writing,
    ]) {
      expect(item.url).toMatch(/^https:\/\/arunvithyasegar\.in\/.*\/$/);
    }
    expect(
      Object.values(data.resources).every((value) =>
        value.startsWith('https://arunvithyasegar.in/'),
      ),
    ).toBe(true);
  });
  it('carries source links, status and limitations into the text versions', () => {
    expect(agentIndexMarkdown()).toContain(
      'https://arunvithyasegar.in/portfolio.json',
    );
    expect(agentIndexMarkdown()).toContain(
      'https://arunvithyasegar.in/startup-ecosystem/incubator-application-readiness/',
    );
    const full = fullPortfolioMarkdown();
    for (const item of caseStudies) {
      expect(full).toContain(item.result);
      expect(full).toContain(item.status);
    }
    for (const post of getAllPosts().filter((item) => !item.draft)) {
      expect(full).toContain(post.content);
    }
    expect(full).toContain('https://annaincubator.org/');
  });
});
