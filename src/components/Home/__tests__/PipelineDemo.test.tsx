import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import PipelineDemo from '../PipelineDemo';
import { dates, metrics } from '../pipeline';

function click(name: RegExp) {
  fireEvent.click(screen.getByRole('button', { name }));
}

describe('application pipeline demo', () => {
  it('matches each filter total to the latest trend point and the review queue', () => {
    render(<PipelineDemo />);
    const filters = within(
      screen.getByRole('group', { name: 'Filter applications' }),
    );
    const latest = dates.at(-1);
    expect(filters.getByRole('button', { pressed: true })).toHaveAccessibleName(
      /^Open/,
    );

    for (const { label, rows } of Object.values(metrics)) {
      const button = filters.getByRole('button', {
        name: (name) => name.startsWith(label),
      });
      expect(within(button).getByText(String(rows.length))).toBeVisible();
      fireEvent.click(button);
      expect(filters.getByRole('button', { pressed: true })).toBe(button);
      expect(
        screen.getByRole('slider', { name: `Weekly applications · ${label}` }),
      ).toHaveAttribute(
        'aria-valuetext',
        `${latest} · ${rows.length} ${label.toLowerCase()}`,
      );

      click(/View queue/);
      expect(screen.queryByRole('slider')).toBeNull();
      expect(screen.getAllByRole('rowheader')).toHaveLength(rows.length);
      expect(
        screen.getByText(`${rows.length} applications · ${latest}`),
      ).toBeVisible();
      click(/View trend/);
      expect(screen.queryByRole('table')).toBeNull();
      expect(filters.getByRole('button', { pressed: true })).toBe(button);
      expect(screen.getByRole('slider')).toHaveAccessibleName(
        `Weekly applications · ${label}`,
      );
    }
  });

  it('exposes the selected week to sighted and screen reader users, then restores the latest on blur', () => {
    render(<PipelineDemo />);
    click(/^Overdue/);
    const slider = screen.getByRole('slider');
    const latest = slider.getAttribute('aria-valuetext');

    act(() => slider.focus());
    expect(slider).toHaveFocus();
    // jsdom does not implement the arrow keys' native range adjustment.
    // Dispatch the input event the browser sends after moving the thumb.
    for (const week of [0, 1, 6]) {
      fireEvent.input(slider, { target: { value: String(week) } });
      const readout = `${dates[week]} · ${metrics.late.history[week]} overdue`;
      expect(slider).toHaveAttribute('aria-valuetext', readout);
      expect(screen.getByText(readout)).toBeVisible();
    }

    act(() => slider.blur());
    expect(slider).toHaveAttribute('aria-valuetext', latest);
    expect(slider).toHaveValue(String(dates.length - 1));
  });

  it('puts the oldest missed deadline first and shows its owner and next action', () => {
    render(<PipelineDemo />);
    click(/^Overdue/);
    click(/View queue/);
    const queue = screen.getByRole('region', { name: /Overdue applications/ });
    queue.focus();
    expect(queue).toHaveFocus();

    const rows = within(queue).getAllByRole('row').slice(1);
    expect(
      rows.map((row) => within(row).getByText(/d late$/).textContent),
    ).toEqual(['5d late', '3d late', '1d late']);
    const first = within(rows[0]);
    expect(first.getByRole('rowheader')).toHaveTextContent('Vela');
    expect(first.getByText('Request pitch deck')).toBeVisible();
    expect(first.getByRole('cell', { name: 'Mira' })).toBeVisible();
  });

  it('filters the visible queue to today through the following six days', () => {
    render(<PipelineDemo />);
    click(/View queue/);
    click(/^Due in 7 days/);
    const queue = within(
      screen.getByRole('region', { name: /Due in 7 days applications/ }),
    );
    const deadlines = queue
      .getAllByRole('row')
      .slice(1)
      .map((row) => within(row).getAllByRole('cell').at(-1)?.textContent);
    expect(deadlines).toEqual([
      'Today',
      'In 1d',
      'In 2d',
      'In 4d',
      'In 5d',
      'In 6d',
    ]);
    click(/^Open/);
    expect(screen.getByText('5d late')).toBeVisible();
    expect(screen.getByText('In 29d')).toBeVisible();
  });
});
