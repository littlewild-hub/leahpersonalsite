import Link from 'next/link';
import { ConstellationGraphic, SiteFooter, SiteHeader } from '../components/SiteChrome';
import { ArrowRightIcon, ArrowUpRightIcon, ArrowDownIcon } from '../components/Icons';
import { constellations, getWorksByConstellation, works } from '../data/catalog-extended';
import speakingStyles from './speaking/speaking.module.css';

export default function Home() {
  const deepProof = works.find((work) => work.slug === 'traces');

  return <>
    <SiteHeader />
    <main id="main-content">
      <section className="opening" id="top">
        <div className="opening__inner">
          <p className="opening__statement">
            I study where public systems break down around real human lives —
            and build the frameworks, programs, and measurement tools that make
            them work differently.
          </p>
          <p className="opening__support">
            Twenty-one works so far: theory that becomes a framework, a framework
            that becomes training, a public problem that becomes a program.
          </p>
          <Link className="opening__enter" href="/work">
            Enter the body of work <ArrowRightIcon />
          </Link>
        </div>
        <div className="opening__art">
          <ConstellationGraphic ambient />
        </div>
      </section>

      <section className="map" aria-labelledby="map-heading">
        <header className="map__head">
          <h2 id="map-heading">A body of work, <em>connected.</em></h2>
          <p>
            Not a chronological portfolio. Five sets of questions, twenty-one
            works, each reaching into the others. Enter anywhere.
          </p>
        </header>
        <div className="map__grid">
          {constellations.map((item) => {
            const count = getWorksByConstellation(item.id).length;
            return (
              <Link className="map__entry" href={`/work#${item.id}`} key={item.id}>
                <span className="map__num">{item.number}</span>
                <span className="map__name">{item.name}</span>
                <span className="map__short">{item.short}</span>
                <span className="map__count">{count} works</span>
              </Link>
            );
          })}
        </div>
      </section>

      {deepProof && (
        <section className="deep" aria-labelledby="deep-heading">
          <div className="deep__label">{deepProof.kind} · {deepProof.year}</div>
          <div className="deep__body">
            <h2 id="deep-heading">{deepProof.title}</h2>
            <p className="deep__sub">{deepProof.subtitle}</p>
            <blockquote className="deep__claim">{deepProof.proposition}</blockquote>
            <p className="deep__summary">{deepProof.summary}</p>
            <Link className="deep__link" href={`/work/${deepProof.slug}`}>
              Read the work <ArrowUpRightIcon />
            </Link>
          </div>
        </section>
      )}

      <section className="range" aria-labelledby="range-heading">
        <h2 id="range-heading" className="range__head">What I actually do, in the field.</h2>
        <p className="range__prose">
          I sit at the seam where <em>systems design</em> meets
          <em> relational analysis</em>: mapping how power, proximity, and care
          move through an institution, then building the operational
          infrastructure — the programs, the measurement tools, the civic
          structures — that let people participate and let care become
          operational rather than aspirational. The work moves between theory
          and the practical reality underneath a plan.
        </p>
        <Link className="range__link" href="/work">
          See all twenty-one works <ArrowDownIcon />
        </Link>
      </section>

      <section className={speakingStyles.homePreview} aria-labelledby="home-speaking-heading">
        <div><h2 id="home-speaking-heading">Some things deserve to be said <em>out loud.</em></h2><p className={speakingStyles.homePreviewLead}>Talks about public service, advocacy, lived expertise, caregiver trauma, civic power, and the emotional realities we are too often asked to tidy up.</p></div>
        <div className={speakingStyles.homePreviewBody}><blockquote>Hope should not be the price of admission to conversations about injustice.</blockquote><p className={speakingStyles.homePreviewFeatured}>Featured plenary: Sitting in the Ick</p><p>Rage, Grief, and Heartache in Public Service and Advocacy</p><Link className="button button--night" href="/speaking">Explore speaking topics <ArrowRightIcon /></Link></div>
      </section>

      <section className="closing">
        <p className="closing__text">
          If this is the problem you are working on — a system that is fragmented,
          hard to measure, or failing the people moving through it — we should
          probably talk. <Link className="closing__link" href="/connect">Start a conversation <ArrowUpRightIcon /></Link>
        </p>
      </section>
    </main>
    <SiteFooter />
  </>;
}
