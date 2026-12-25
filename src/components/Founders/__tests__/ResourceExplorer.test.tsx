import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ResourceExplorer from '../ResourceExplorer';

describe('Founder resource explorer', () => {
  it('renders all 31 notes and all seven collection links initially', () => {
    render(<ResourceExplorer />);
    expect(screen.getByRole('status')).toHaveTextContent(
      '31 of 31 notes shown',
    );
    expect(
      within(
        screen.getByRole('navigation', { name: 'Founder strategy topics' }),
      ).getAllByRole('link'),
    ).toHaveLength(7);
    expect(
      screen.getByRole('link', { name: 'How to plan an MVP' }),
    ).toHaveAttribute('href', expect.stringContaining('notion.site'));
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
      '31 of 31 notes shown',
    );
  });

  it('filters categories and shows an accessible empty state', () => {
    render(<ResourceExplorer />);
    fireEvent.change(screen.getByRole('combobox', { name: 'Strategy topic' }), {
      target: { value: 'team' },
    });
    expect(screen.getByRole('status')).toHaveTextContent('6 of 31 notes shown');
    fireEvent.change(screen.getByRole('searchbox'), {
      target: { value: 'not-a-matching-note' },
    });
    expect(screen.getByRole('status')).toHaveTextContent('0 of 31 notes shown');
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
      '31 of 31 notes shown',
    );
  });
});
