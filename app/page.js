import Link from 'next/link';
import { SiteFooter, SiteHeader } from '../components/SiteChrome';
import { constellations } from '../data/catalog-extended';

export default function Home() {
  return <>
    <SiteHeader />
    <main id="main-content" className="folio">
      <section className="night-sky">
        <div className="leaf">
          <h1>for the love of<br />our neighbors.</h1>
          <p>I’m Leah Buzek, a program strategist, researcher and founder of <a href="https://incubrighter.org/">IncuBrighter</a> in Ohio.</p>
          <p>I have a particular interest in the things we ask people to do without ever stopping to consider whether they can reasonably be expected to do them.</p>
          <Link className="inklink" href="/about">More about me →</Link>
        </div>
      </section>
      <section className="paper">
        <div className="leaf split">
          <div><p className="rubric">Current research</p>
            <h2>Who’s going to do all of this on Tuesday?</h2></div>
          <div>
            <p>The school calls. The appointment is across town. The caseworker needs a form by three. Somewhere in that plan is a parent with a job.</p>
            <p>My graduate research asks how caring for a young person changes when several public systems are involved in the same family’s life.</p>
            <Link className="inklink" href="/work/calling-it-what-it-is#study">The proposed study →</Link>{' '}
            <Link className="inklink" href="/work/traces">Explore TRACEs →</Link>
          </div>
        </div>
        <div className="leaf selections">
          <p className="rubric">Elsewhere in my work</p>
          <Link href="/work/raise-the-bar"><h2>Raise the Bar</h2><p>How 46 Ohio venues got involved in a domestic violence awareness campaign.</p><span aria-hidden="true">→</span></Link>
          <Link href="/work/bean-soup-theory"><h2>What If I Don’t Like Beans?</h2><p>It was a recipe for bean soup. How did we get to anti-intellectualism?</p><span aria-hidden="true">→</span></Link>
        </div>
      </section>
      <section className="leaf split">
        <div><h2>Body of work</h2><Link className="inklink" href="/work">Browse the full archive →</Link></div>
        <div className="contents">{constellations.map(c => <Link key={c.id} href={'/work#'+c.id}>{c.name}<span aria-hidden="true">→</span></Link>)}</div>
      </section>
      <section className="paper">
        <div className="leaf split"><div><p className="rubric">Speaking</p><h2>Sitting in the Ick</h2></div>
          <div><blockquote>Hope should not be the price of admission to conversations about injustice.</blockquote>
            <Link href="/speaking" className="inklink">Talks and recordings →</Link></div></div>
      </section>
    </main>
    <SiteFooter />
  </>;
}
