import Link from 'next/link';
import { SiteHeaderClient } from './SiteHeaderClient';

export function SiteHeader({ tone = 'night' }) {
  return <SiteHeaderClient tone={tone} />;
}

export function SiteFooter() {
  return (
    <footer className="colophon">
      <div>
        <Link className="signature" href="/work/love-as-service">for the love of our neighbors.</Link>
        <div className="endlinks">
          <a href="https://medium.com/@progresswithpurpose">Medium</a>
          <a href="https://substack.com/@coordinatesmayvary">Substack</a>
          <a href="https://incubrighter.org/">IncuBrighter</a>
          <Link href="/connect">Contact Leah</Link>
        </div>
      </div>
    </footer>
  );
}
