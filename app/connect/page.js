import { Suspense } from 'react';
import { SiteFooter, SiteHeader } from '../../components/SiteChrome';
import { socialImage } from '../../lib/site-metadata';
import InquiryForm from './InquiryForm';
import styles from './connect.module.css';

export const metadata = {
  title: 'Connect — Leah Buzek',
  description: 'Contact Leah Buzek about speaking, research or a project.',
  alternates: { canonical: '/connect' },
  openGraph: {
    title: 'Connect — Leah Buzek',
    description: 'Speaking, collaboration, consulting, research, and institutional work with Leah Buzek.',
    url: '/connect',
    type: 'website',
    images: [socialImage],
  },
};

export default function ConnectPage() {
  return <>
    <SiteHeader />
    <main id="main-content" className={styles.page}>
      <section className={styles.inquiry} id="inquiry">
        <div className="folio">
          <h1>Write to me</h1>
          <p>If something here made you think, “We’re dealing with this too,” that’s enough of a reason to write.</p>
          <p>For a speaking invitation, include the date, audience and location if you know them.</p>
          <p>For nonprofit consulting and strategic planning, visit <a href="https://incubrighter.org/">IncuBrighter</a>.</p>
          <a className="inklink" href="mailto:LeahGBuzek@gmail.com">LeahGBuzek@gmail.com</a>
        </div>
        <Suspense fallback={<p>Loading the contact form…</p>}><InquiryForm /></Suspense>
      </section>
    </main>
    <SiteFooter />
  </>;
}
