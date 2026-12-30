import Link from 'next/link';
import { snippets } from '@/data/search';
import Footer from './Footer';

interface PageWrapperProps {
  trail?: string;
  label?: string;
  children: React.ReactNode;
  hideFooter?: boolean;
  mainClassName?: string;
}

/** Target for the skip link in the root layout. */
export const MAIN_CONTENT_ID = 'main-content';

/** The structure every page shares: its main landmark, then the footer. */
export default function PageWrapper({
  children,
  trail,
  label,
  hideFooter = false,
  mainClassName,
}: PageWrapperProps) {
  const section = trail?.split('/')[1];
  const parent = '/' + section + '/';
  return (
    <div className="page-container">
      <main
        id={MAIN_CONTENT_ID}
        tabIndex={-1}
        className={['page-main', mainClassName].filter(Boolean).join(' ')}
      >
        {trail && (
          <nav aria-label="Breadcrumb" className="project-entry-meta">
            <Link href="/">Home</Link> /{' '}
            {parent !== trail && (
              <>
                <Link href={parent}>{snippets[parent]?.title ?? section}</Link>{' '}
                /{' '}
              </>
            )}
            <span aria-current="page">
              {label ?? snippets[trail]?.title ?? section}
            </span>
          </nav>
        )}
        {children}
      </main>
      {!hideFooter && <Footer />}
    </div>
  );
}
