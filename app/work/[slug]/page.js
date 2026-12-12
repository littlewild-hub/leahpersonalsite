import Link from 'next/link';
import LoveAsService from '../../../components/LoveAsService';
import { notFound } from 'next/navigation';
import { SiteFooter, SiteHeader } from '../../../components/SiteChrome';

import { getConstellation, getWork, works } from '../../../data/catalog-extended';
import { socialImage, twitterImage } from '../../../lib/site-metadata';


const siteUrl = 'https://www.leahbuzek.com';

export function generateStaticParams() {
  return works.map((work) => ({ slug: work.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const work = getWork(slug);
  if (!work) return {};

  const canonical = `/work/${work.slug}`;

  return {
    title: `${work.title} — Leah Buzek`,
    description: work.summary,
    alternates: { canonical },
    keywords: [work.title, ...(work.tags || []), 'Leah Buzek'],
    openGraph: {
      title: `${work.title} — Leah Buzek`,
      description: work.summary,
      type: 'article',
      url: canonical,
      siteName: 'Leah Buzek — Public Portfolio',
      images: [socialImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${work.title} — Leah Buzek`,
      description: work.summary,
      images: [twitterImage],
    },
  };
}

export default async function WorkPage({ params }) {
  const { slug } = await params;
  const work = getWork(slug);
  if (!work) notFound();

  const constellation = getConstellation(work.constellation);
  const related = (work.related || []).map(getWork).filter(Boolean);
  const canonicalUrl = `${siteUrl}/work/${work.slug}`;

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CreativeWork',
        '@id': `${canonicalUrl}#work`,
        url: canonicalUrl,
        name: work.title,
        headline: work.title,
        alternativeHeadline: work.subtitle,
        description: work.summary,
        abstract: work.proposition,
        author: { '@id': `${siteUrl}/#person` },
        creator: { '@id': `${siteUrl}/#person` },
        isPartOf: { '@id': `${siteUrl}/#website` },
        genre: work.kind,
        keywords: (work.tags || []).join(', '),
        inLanguage: 'en-US',
        about: (work.tags || []).map((tag) => ({ '@type': 'Thing', name: tag })),
        citation: related.map((item) => `${siteUrl}/work/${item.slug}`),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Body of work',
            item: `${siteUrl}/work`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: constellation.name,
            item: `${siteUrl}/work#${constellation.id}`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: work.title,
            item: canonicalUrl,
          },
        ],
      },
    ],
  };

  const fullPaper = slug === 'love-as-service';
  const policy = work.constellation === 'policy-program-design';
  const isEssay = ['public-writing', 'relational-ethics'].includes(work.constellation);
  const sections = ['epic','sequential-intercept-model-survivor-systems','raise-the-bar'].includes(slug) ? work.sections : [];
  const from = encodeURIComponent('/work/' + slug);

  return <>
    <SiteHeader />
    <main id="main-content" className="folio">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
      <article className={isEssay ? 'essay' : 'project'}>
        <header className="leaf mast">
          <nav className="trail" aria-label="Breadcrumb">
            <Link href="/work">Body of work</Link> / <Link href={'/work#'+constellation.id}>{constellation.name}</Link>
          </nav>
          <h1>{work.title}</h1>
          <p>{work.subtitle}</p>
          <p className="rubric">{work.kind} · {work.year} · {fullPaper ? 'Full text' : work.status}</p>
        </header>
        <div className="paper">
          <div className={isEssay ? 'leaf prose' : 'leaf report'}>
            <div><p className="lead">{work.opening}</p>
              {work.externalUrl && <a className="inklink" href={work.externalUrl}>Read the essay on Substack ↗</a>}
              {policy && <p className="fine">Proposed policy · No applications are available here.</p>}
            </div>
            <div className="reading">
              {fullPaper ? <>
                <details>
                  <summary>About the paper</summary>
                  {work.paragraphs.map(p => <p key={p}>{p}</p>)}
                </details>
                <LoveAsService />
              </> : work.paragraphs.map(p => <p key={p}>{p}</p>)}
              {isEssay && !work.externalUrl && !fullPaper && work.contributions?.length > 0 &&
                <details><summary>{slug === 'bean-soup-theory' ? 'Inside the analysis' : 'Notes on the argument'}</summary>
                  <ul>{work.contributions.map(item => <li key={item}>{item}</li>)}</ul>
                </details>}
              {work.study && <section id="study"><h2>My graduate research</h2><p>{work.study}</p></section>}
              {policy && <details><summary>Proposed provisions</summary>
                <ul>{work.contributions.map(text => <li key={text}>{text}</li>)}</ul>
              </details>}
              {sections?.map(s => <details key={s.label}><summary>{s.label}</summary>
                {s.intro && <p>{s.intro}</p>}
                <ul>{s.items.map(item => <li key={item}>{item}</li>)}</ul>
              </details>)}
              {slug === 'traces' && <details><summary>Using TRACEs in a conversation</summary>
                <p>The short form uses yes, no and not applicable responses. It’s designed for a 10–15 minute check-in. A longer conversation can help identify where someone wants support or a referral. A facilitator can listen and help with that next step without acting as a therapist.</p>
                <Link href="/speaking">Talks and past presentations</Link>
              </details>}
              {['incubrighter','new-directions','traces'].includes(slug) &&
                <a className="inklink" href="https://incubrighter.org/">Visit IncuBrighter ↗</a>}
              {!work.externalUrl && <Link className="inklink" href={'/connect?from='+from+(work.study || slug === 'traces' ? '&type=research' : '&type=other')}>Ask me about this {isEssay ? 'paper' : 'project'} →</Link>}
            </div>
          </div>
        </div>
      </article>
      {related.length > 0 && <section className="leaf split related">
        <h2>Related work</h2>
        <div className="contents">{related.map(w => <Link href={'/work/'+w.slug} key={w.slug}>{w.title}<span aria-hidden="true">→</span></Link>)}</div>
      </section>}
    </main>
    <SiteFooter />
  </>;
}
