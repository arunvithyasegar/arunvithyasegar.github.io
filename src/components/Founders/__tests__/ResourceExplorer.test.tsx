import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { founderNoteCount, founderTopics } from '@/data/founder-resources';
import ResourceExplorer from '../ResourceExplorer';

describe('Founder resource explorer', () => {
  it('renders all notes and all collection links initially', () => {
    render(<ResourceExplorer />);
    expect(screen.getByRole('status')).toHaveTextContent(
      `${founderNoteCount} of ${founderNoteCount} notes shown`,
    );
    expect(
      within(
        screen.getByRole('navigation', { name: 'Founder strategy topics' }),
      ).getAllByRole('link'),
    ).toHaveLength(founderTopics.length);
    const note = screen.getByRole('link', { name: 'How to plan an MVP' });
    expect(note).toHaveAttribute(
      'href',
      expect.stringContaining('notion.site'),
    );
    expect(note).toHaveAttribute('target', '_blank');
    expect(note).toHaveAttribute('rel', 'noreferrer');
  });

  it('puts the searchable strategy library before external reading', () => {
    render(<ResourceExplorer />);
    const headings = screen.getAllByRole('heading', { level: 2 });
    expect(headings[0]).toHaveTextContent('Explore the strategy library');
    expect(headings[1]).toHaveTextContent('Venture capital & AI');
  });

  it('searches individual notes and resets cleanly', () => {
    render(<ResourceExplorer />);
    fireEvent.change(screen.getByRole('searchbox', { name: 'Search notes' }), {
      target: { value: 'MVP' },
    });
    expect(
      screen.getByRole('link', { name: 'How to plan an MVP' }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('link', { name: 'How to lead' }),
    ).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Clear filters' }));
    expect(screen.getByRole('status')).toHaveTextContent(
      `${founderNoteCount} of ${founderNoteCount} notes shown`,
    );
  });

  it('filters categories and shows an accessible empty state', () => {
    render(<ResourceExplorer />);
    fireEvent.change(screen.getByRole('combobox', { name: 'Strategy topic' }), {
      target: { value: 'team' },
    });
    expect(screen.getByRole('status')).toHaveTextContent(
      `6 of ${founderNoteCount} notes shown`,
    );
    fireEvent.change(screen.getByRole('searchbox'), {
      target: { value: 'not-a-matching-note' },
    });
    expect(screen.getByRole('status')).toHaveTextContent(
      `0 of ${founderNoteCount} notes shown`,
    );
    expect(
      screen.getByText(
        'No matching notes. Try another search or clear the filters.',
      ),
    ).toBeInTheDocument();
    fireEvent.click(
      within(screen.getByRole('navigation')).getByRole('link', {
        name: 'Product strategy & customer discovery',
      }),
    );
    expect(screen.getByRole('status')).toHaveTextContent(
      `${founderNoteCount} of ${founderNoteCount} notes shown`,
    );
  });

  it('restores the capital topic from the external reading', () => {
    const { container } = render(<ResourceExplorer />);
    fireEvent.change(screen.getByRole('combobox', { name: 'Strategy topic' }), {
      target: { value: 'team' },
    });
    fireEvent.change(screen.getByRole('searchbox'), {
      target: { value: 'not-a-matching-note' },
    });
    expect(container.querySelector('#capital')).not.toBeInTheDocument();
    const capital = screen.getByRole('link', {
      name: 'Explore capital strategy & investor readiness',
    });
    expect(capital).toHaveAttribute('href', '#capital');
    fireEvent.click(capital);
    expect(container.querySelector('#capital')).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent(
      `${founderNoteCount} of ${founderNoteCount} notes shown`,
    );
    const article = screen.getByRole('link', {
      name: 'AI consumes Asia’s VC industry',
    });
    expect(article).toHaveAttribute(
      'href',
      'https://tinyurl.com/AVCJAnuvratJain',
    );
  });
});
