'use client';

import { useEffect } from 'react';

/** Owner-requested casual-copy restrictions; exported content stays crawlable. */
export default function ContentInteractionGuard() {
  useEffect(() => {
    const editable = (target: EventTarget | null) => {
      const element =
        target instanceof Element
          ? target
          : target instanceof Node
            ? target.parentElement
            : null;
      return Boolean(
        element?.closest('input, textarea, [contenteditable="true"]'),
      );
    };
    const blockMenu = (event: Event) => event.preventDefault();
    const blockContent = (event: Event) => {
      if (!editable(event.target)) event.preventDefault();
    };
    const blockShortcut = (event: KeyboardEvent) => {
      if (
        (event.ctrlKey || event.metaKey) &&
        ['a', 'c', 'x'].includes(event.key.toLowerCase()) &&
        !editable(event.target)
      ) {
        event.preventDefault();
      }
    };
    document.addEventListener('contextmenu', blockMenu, true);
    for (const type of ['selectstart', 'copy', 'cut', 'dragstart'])
      document.addEventListener(type, blockContent, true);
    document.addEventListener('keydown', blockShortcut, true);
    return () => {
      document.removeEventListener('contextmenu', blockMenu, true);
      for (const type of ['selectstart', 'copy', 'cut', 'dragstart'])
        document.removeEventListener(type, blockContent, true);
      document.removeEventListener('keydown', blockShortcut, true);
    };
  }, []);
  return null;
}
