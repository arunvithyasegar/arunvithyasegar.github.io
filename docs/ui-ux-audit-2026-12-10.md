# UI and UX audit — 10 December 2026

## Scope and limits

Reviewed the shared layout, navigation, footer, theme system, homepage, Selected Work, Expertise, startup ecosystem guide, contact flow and accessibility controls in source, plus the generated static export. Interactive browser inspection was unavailable, and the automated production probe is receiving a Cloudflare challenge. This is a source and export audit, not a screenshot comparison, usability study or WCAG certification. Mobile appearance, actual focus visibility, browser zoom and assistive-technology behaviour still need hands-on verification.

## Findings

| Priority | Finding                                                                                                                                                                                                                              | Action                                                                                                                                                                                        |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| High     | The owner-requested global selection, copy and context-menu restrictions interfere with browser conventions and practical tasks such as quoting a passage or copying contact details. They do not prevent extraction of public HTML. | Preserved because the owner explicitly requested these controls. Recommend reconsidering them for accessibility and visitor convenience. No change to that preference was made in this audit. |
| Moderate | The founder guide is long but had no local navigation, explicit ordered-list styling or reading-width treatment. Readers arriving from Expertise could lose context and scanning cues.                                               | Added section links, numbered steps, a shared reading measure and clearer subheading spacing. Content remains visible without JavaScript.                                                     |
| Moderate | Anchor links to consulting-page sections had no shared fixed-header offset, so the header could cover the destination heading.                                                                                                       | Applied the existing seven-rem offset to identified consulting-page sections, including guide and work destinations.                                                                          |
| Moderate | Shared buttons had a fixed height, which cannot grow with wrapped labels at narrow widths or increased text size.                                                                                                                    | Use a minimum height with vertical padding, maximum width and wrapping. Existing compact-action styling remains separate. Real 200%/400% zoom still needs browser review.                     |
| Moderate | Footer link boxes were approximately 32px tall at default sizing. While not automatically a WCAG failure, they provided smaller touch targets than the main navigation.                                                              | Increased individual footer link targets to at least 44px with vertically centred text.                                                                                                       |
| Moderate | Production access from the GitHub runner is challenged by Cloudflare. That prevents automated live usability smoke verification and may affect other automated clients; ordinary visitor impact is unverified.                       | Tracked in the workflow audit. Identify the precise rule through Cloudflare Security Events rather than disabling security globally.                                                          |
| Low      | Main navigation, Professional profile, Resume, About and Expertise expose overlapping paths into the same professional story.                                                                                                        | Retained existing URLs and content. Consider a future navigation study before consolidating pages; preserve redirects if any route is retired.                                                |
| Low      | Homepage action labels use 12px text in CSS. Their minimum height is adequate, but the text may be difficult for some visitors to scan.                                                                                              | Recommend testing 14–16px action text on an actual narrow viewport before changing the hero composition.                                                                                      |
| Low      | The portfolio combines a desert hero, particle animation, portrait reveal and decorative waterfront footer. Source provides motion fallbacks, but overall visual pacing and device performance need real-device evaluation.          | Preserve the approved design. Avoid adding further continuous effects; evaluate the current page with reduced motion, keyboard input and lower-powered mobile hardware.                       |

## What is working in the implementation

- Clear evidence-oriented homepage wording, selected-work and resume actions, and visible contact paths.
- Professional summaries distinguish delivered work, planned architecture and unconfirmed outcomes.
- Header active-route state and labelled navigation landmarks; mobile quick links for Work and Contact.
- Skip link, main landmark and keyboard focus styles.
- Mobile menu implements Escape handling, focus trapping, focus restoration and scroll locking.
- Three-state light/dark/system control with shared colour tokens and accessible labels.
- Reduced-motion paths, particle pause control and a static-view bypass for the portrait interlude.
- Native disclosure elements for detailed project evidence rather than mandatory modal interactions.
- Social links have accessible names and new-tab warnings; the contact page exposes the actual email address.
- Source attribution distinguishes the personal founder-learning guide from Stanford programmes or credentials.

## Recommended hands-on acceptance pass

1. At 320, 375, 768 and 1440 CSS pixels, visit Home, Work, Expertise, Startup ecosystem, Resume and Contact in both themes. Check horizontal overflow and long labels.
2. At 200% and 400% zoom, verify that buttons grow, navigation remains usable and no content is obscured by fixed elements.
3. Use only Tab, Shift+Tab, Enter and Escape: follow the skip link, open/close the menu, change theme, expand work evidence and use the portrait static-view control.
4. With reduced motion enabled, check that all content and contact actions remain available without continuous animation.
5. With a screen reader, verify heading order, landmarks, disclosure state and external-link names. Check that any live-age display does not generate continuous announcements.
6. On a touch device, check footer target spacing and confirm that email, social profiles, PDF and CSV downloads open as expected.
7. Once the Cloudflare challenge is resolved for the automated probe, confirm current content, canonical URLs, downloads and real missing-page HTTP status on the custom domain.

## Validation

Run formatting, lint and type checks; existing contrast, stylesheet, mobile-menu and theme-control tests; production build; static and agent-source export verification; offline production smoke checks; and export-size budgets. These automated checks support the code changes but do not replace the hands-on acceptance pass above.
