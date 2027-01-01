// Fictional review queue on 27 July. No live records or system clock.
// Days relative to the 30-day review deadline, earliest first.
const examples: [string, number, string, string][] = [
  ['Vela', -5, 'Mira', 'Request pitch deck'],
  ['Kite', -3, 'Dev', 'Confirm eligibility'],
  ['Sprout', -1, 'Ali', 'Send review notes'],
  ['Delta', 0, 'Dev', 'Schedule interview'],
  ['Lumen', 1, 'Mira', 'Review finances'],
  ['Mango', 2, 'Ali', 'Verify registration'],
  ['Reed', 4, 'Ali', 'Review pitch deck'],
  ['Slate', 5, 'Dev', 'Check references'],
  ['Orbit', 6, 'Mira', 'Review pilot plan'],
  ['Coral', 8, 'Dev', 'Check references'],
  ['Cove', 9, 'Ali', 'Schedule interview'],
  ['Lake', 11, 'Mira', 'Review finances'],
  ['Pine', 12, 'Dev', 'Request pitch deck'],
  ['Clay', 13, 'Mira', 'Verify registration'],
  ['Seed', 14, 'Ali', 'Confirm eligibility'],
  ['Lily', 15, 'Dev', 'Review pitch deck'],
  ['Fern', 17, 'Mira', 'Check references'],
  ['Dune', 18, 'Ali', 'Review pilot plan'],
  ['Kelp', 19, 'Dev', 'Verify registration'],
  ['Wren', 21, 'Ali', 'Review finances'],
  ['Loom', 22, 'Mira', 'Confirm eligibility'],
  ['Cedar', 25, 'Dev', 'Review pitch deck'],
  ['Olive', 28, 'Ali', 'Check references'],
  ['Banyan', 29, 'Mira', 'Verify registration'],
];

const applications = examples.map(([name, days, owner, action]) => ({
  name,
  days,
  owner,
  action,
}));

export const dates = [
  '4 May',
  '11 May',
  '18 May',
  '25 May',
  '1 Jun',
  '8 Jun',
  '15 Jun',
  '22 Jun',
  '29 Jun',
  '6 Jul',
  '13 Jul',
  '20 Jul',
  '27 Jul',
];

// Twelve historical weekly snapshots; always derive the last point from the queue.
export const metrics = {
  open: {
    label: 'Open',
    rows: applications,
    history: [5, 8, 7, 11, 10, 14, 16, 13, 17, 19, 18, 22],
  },
  due: {
    label: 'Due in 7 days',
    rows: applications.filter(({ days }) => days >= 0 && days < 7),
    history: [1, 3, 2, 4, 5, 3, 3, 4, 3, 5, 4, 5],
  },
  late: {
    label: 'Overdue',
    rows: applications.filter(({ days }) => days < 0),
    history: [1, 0, 2, 1, 2, 3, 1, 2, 2, 4, 5, 2],
  },
};
export type Metric = keyof typeof metrics;
