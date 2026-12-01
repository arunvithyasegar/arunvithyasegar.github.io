import data, { DISCORD_HANDLE } from '@/data/contact';

interface ContactIconsProps {
  includeEmail?: boolean;
  /** Name each profile beside its mark, for a page where they are the content. */
  labelled?: boolean;
}

export default function ContactIcons({
  includeEmail = true,
  labelled = false,
}: ContactIconsProps) {
  return (
    <ul className={labelled ? 'icons icons--labelled' : 'icons'}>
      {data
        .filter((item) => includeEmail || !item.link.startsWith('mailto:'))
        .map((s) => {
          // A mailto: hands off to a mail client, so it neither opens a tab nor
          // needs the warning.
          const isMailto = s.link.startsWith('mailto:');
          const showLabel = labelled || s.id === 'discord';
          const label =
            s.id === 'discord' ? `Discord · ${DISCORD_HANDLE}` : s.label;

          return (
            <li
              key={s.label}
              className={s.id === 'discord' ? 'icons-profile' : undefined}
            >
              <a
                href={s.link}
                aria-label={
                  showLabel
                    ? undefined
                    : isMailto
                      ? s.label
                      : `${s.label} (opens in new tab)`
                }
                {...(isMailto
                  ? {}
                  : { target: '_blank', rel: 'noopener noreferrer' })}
              >
                <svg
                  viewBox={s.icon.viewBox}
                  fill={s.icon.stroke ? 'none' : 'currentColor'}
                  stroke={s.icon.stroke ? 'currentColor' : undefined}
                  strokeWidth={s.icon.stroke ? 1.8 : undefined}
                  strokeLinecap={s.icon.stroke ? 'round' : undefined}
                  aria-hidden="true"
                  focusable="false"
                  className="size-5"
                >
                  <path d={s.icon.path} />
                </svg>
                {showLabel && (
                  <>
                    {label}
                    {!isMailto && (
                      <span className="sr-only"> (opens in new tab)</span>
                    )}
                  </>
                )}
              </a>
            </li>
          );
        })}
    </ul>
  );
}
