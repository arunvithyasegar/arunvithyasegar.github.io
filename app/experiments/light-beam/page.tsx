import Hero from '@/components/Template/Hero';
import PageWrapper from '@/components/Template/PageWrapper';
import { createPageMetadata } from '@/lib/metadata';

const pageMetadata = createPageMetadata({
  title: 'Light beam hero demo',
  description:
    'An interactive light-beam animation with reduced-motion support.',
  path: '/experiments/light-beam/',
});
export const metadata = {
  ...pageMetadata,
  robots: { index: false, follow: true },
};
export default function Page() {
  return (
    <PageWrapper mainClassName="premium-home" hideFooter>
      <Hero workHref="/projects/" />
      <p>
        <a href="/">Return to the full portfolio</a>
      </p>
    </PageWrapper>
  );
}
