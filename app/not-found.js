import Link from 'next/link';
import { SiteFooter, SiteHeader } from '../components/SiteChrome';
import { ArrowRightIcon } from '../components/Icons';
import styles from './not-found.module.css';

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className={styles.page} id="main-content">
        <p className={styles.code} aria-hidden="true">404</p>
        <h1>Page not found</h1>
        <p>Try the archive, or browse by topic from the homepage.</p>
        <Link className="button button--peach" href="/work">
          Return to the body of work <ArrowRightIcon />
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}
