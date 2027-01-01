import { AUTHOR_NAME } from '@/lib/utils';
export const FOUNDER_RESOURCES_PATH = '/startup-ecosystem/founder-resources';

export interface Route {
  label: string;
  path: string;
  index?: boolean;
  primary?: boolean;
}
const routes: Route[] = [
  { index: true, label: AUTHOR_NAME, path: '/' },
  { label: 'Work', path: '/projects' },
  { label: 'Founder resources', path: FOUNDER_RESOURCES_PATH },
  { label: 'Writing', path: '/writing' },
  { label: 'About', path: '/about' },
  { label: 'Resume', path: '/resume' },
  { label: 'Contact', path: '/contact' },
  { label: 'Expertise', path: '/services', primary: false },
  { label: 'Case studies', path: '/case-studies', primary: false },
  { label: 'Professional profile', path: '/hire', primary: false },
  { label: 'Speaking', path: '/speaking', primary: false },
  { label: 'Startup ecosystem', path: '/startup-ecosystem', primary: false },
  { label: 'Stats', path: '/stats', primary: false },
  { label: 'Public sources & AI agents', path: '/agents', primary: false },
];
export default routes;
