import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import ContentInteractionGuard from '../ContentInteractionGuard';

afterEach(cleanup);

it('blocks context menus, selection and copy shortcuts on site content', () => {
  render(
    <>
      <ContentInteractionGuard />
      <p>Portfolio content</p>
    </>,
  );
  const content = screen.getByText('Portfolio content');
  for (const type of [
    'contextmenu',
    'selectstart',
    'copy',
    'cut',
    'dragstart',
  ]) {
    expect(
      content.dispatchEvent(
        new Event(type, { bubbles: true, cancelable: true }),
      ),
    ).toBe(false);
  }
  expect(fireEvent.keyDown(content, { key: 'a', ctrlKey: true })).toBe(false);
  expect(fireEvent.keyDown(content, { key: 'c', metaKey: true })).toBe(false);
  expect(fireEvent.keyDown(content, { key: 'Tab' })).toBe(true);
  expect(fireEvent.keyDown(content, { key: 'Enter' })).toBe(true);
});

it('preserves editing in visitor text fields and removes listeners on unmount', () => {
  const { unmount } = render(
    <>
      <ContentInteractionGuard />
      <input aria-label="Message" />
      <div contentEditable suppressContentEditableWarning>
        Editable text
      </div>
    </>,
  );
  const input = screen.getByRole('textbox', { name: 'Message' });
  expect(fireEvent.keyDown(input, { key: 'a', ctrlKey: true })).toBe(true);
  expect(
    input.dispatchEvent(new Event('copy', { bubbles: true, cancelable: true })),
  ).toBe(true);
  expect(
    screen
      .getByText('Editable text')
      .dispatchEvent(
        new Event('selectstart', { bubbles: true, cancelable: true }),
      ),
  ).toBe(true);
  const text = screen.getByText('Editable text').firstChild;
  expect(
    text?.dispatchEvent(
      new Event('selectstart', { bubbles: true, cancelable: true }),
    ),
  ).toBe(true);
  unmount();
  expect(
    document.dispatchEvent(new Event('contextmenu', { cancelable: true })),
  ).toBe(true);
});
