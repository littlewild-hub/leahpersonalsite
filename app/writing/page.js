import Link from 'next/link';
import { SiteFooter, SiteHeader } from '../../components/SiteChrome';
import { ArrowUpRightIcon } from '../../components/Icons';
import { works } from '../../data/catalog-extended';
import { getExternalWriting, SOURCES } from '../../lib/external-writing';
import { socialImage } from '../../lib/site-metadata';

export const metadata = {
  title: 'Writing — Leah Buzek',
  description: 'Essays, cultural analysis, public arguments, and developing ideas from Leah Buzek.',
  alternates: { canonical: '/writing' },
  openGraph: {
    title: 'Writing — Leah Buzek',
    description: 'Essays, cultural analysis, public arguments, and developing ideas from Leah Buzek.',
    url: '/writing',
    type: 'website',
    images: [socialImage],
  },
};

export const revalidate = 3600;

function formatDate(value) {
  if (!value) return '';
  return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'America/New_York' }).format(new Date(value));
}

export default async function WritingPage() {
  const external = (await getExternalWriting()).filter(post => !post.url.includes('/p/we-didnt-drop-out-of-civic-life-you'));
  const internal = works.filter((work) => work.constellation === 'public-writing');

  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <header className="leaf folio essay-pick">
          <p className="rubric">Selected essay · March 2026</p>
          <h1>We Didn’t Drop Out of Civic Life. You Priced Us Out.</h1>
          <p>Where can you spend an afternoon with other people without having to buy something?</p>
          <a className="inklink" href="https://coordinatesmayvary.substack.com/p/we-didnt-drop-out-of-civic-life-you">Read on Substack ↗</a>
          <Link className="inklink" href="/work/bean-soup-theory">What If I Don’t Like Beans? →</Link>
        </header>
        <section className="platform-strip" aria-label="Publishing platforms">
          {SOURCES.map((source) => (
            <a href={source.profile} target="_blank" rel="noreferrer" key={source.platform}>
              <span>{source.platform}</span>
              <b>Open profile <ArrowUpRightIcon /></b>
            </a>
          ))}
        </section>

        {external.length ? (
          <section className="external-writing">
            <header className="section-title-row">
              <div>
                <h2>More writing</h2>
              </div>
            </header>
            <div className="external-grid">
              {external.map((post) => (
                <a href={post.url} target="_blank" rel="noreferrer" key={post.id}>
                  <p className="external-meta">{post.platform}{post.date ? ` · ${formatDate(post.date)}` : ''}</p>
                  <h3>{post.title}</h3>
                  {post.excerpt ? <p>{post.excerpt}</p> : null}
                  <span>Read on {post.platform} <ArrowUpRightIcon /></span>
                </a>
              ))}
            </div>
          </section>
        ) : (
          <section className="feed-fallback">
            <p>The live feeds are temporarily unavailable, but both public archives remain linked above.</p>
          </section>
        )}

        <section className="writing-in-corpus">
          <header className="section-title-row section-title-row--light">
            <div>
              <h2>Notes on three essays</h2>
            </div>

          </header>
          <div className="writing-corpus-list">
            {internal.map((work) => (
              <Link href={`/work/${work.slug}`} key={work.slug}>
                <div>
                  <p>{work.kind} · {work.year}</p>
                  <h3>{work.title}</h3>
                  <span>{work.subtitle}</span>
                </div>
                <b aria-hidden="true"><ArrowUpRightIcon /></b>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
