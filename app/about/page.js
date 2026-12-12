import Image from 'next/image';
import Link from 'next/link';
import { SiteFooter, SiteHeader } from '../../components/SiteChrome';
import { ArrowUpRightIcon } from '../../components/Icons';
import { socialImage } from '../../lib/site-metadata';

export const metadata = {
  title: 'About Leah Buzek',
  description:
    'Leah Buzek is a program strategist, systems designer, researcher, and public-service practitioner working across care, civic infrastructure, and institutional design.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About Leah Buzek',
    description:
      'Leah Buzek is a program strategist, systems designer, researcher, and public-service practitioner working across care, civic infrastructure, and institutional design.',
    url: '/about',
    type: 'profile',
    images: [socialImage],
  },
};

const experience = [
  {
    period: 'Dec 2026–present', organization: 'Ohio Domestic Violence Network',
    role: 'Independent contractor',
    description: 'After my AmeriCorps term, I stayed on to support ODVN’s member programs, including work on resources for shelter staff.',
  },
  {
    period: '2025–present', organization: 'IncuBrighter',
    role: 'Founder',
    description: 'I started IncuBrighter to give projects like TRACEs a place to develop. I also work with nonprofit teams on the practical choices behind their strategic plans.',
  },
  {
    period: 'Dec 2024–Dec 2026', organization: 'Ohio Domestic Violence Network · AmeriCorps',
    role: 'VISTA, Survivor Engagement & Program Coordination',
    description: 'I worked on survivor leadership, coordinated a statewide needs assessment on domestic violence and substance use services, and helped run Raise the Bar. My work also included staff training and annual planning.',
  },
  {
    period: 'Dec 2023–Sept 2024', organization: 'Child & Adolescent Behavioral Health',
    role: 'Family Peer Supporter',
    description: 'I worked alongside families involved with mental health and juvenile justice services, co-managed three United Way-funded Triple P expansion programs and co-wrote a successful Family Success Network grant application.',
  },
  {
    period: '2023–present', organization: 'Independent work',
    role: 'Research and writing',
    description: 'My writing ranges from the ethics of care to Ohio housing policy. I’m particularly interested in what happens to caregivers when several agencies are involved with one child.',
  },
];

const trainingTopics = [
  { name: 'Family, youth & multi-system care', count: 76, percent: 50.7 },
  { name: 'Behavioral health & treatment', count: 63, percent: 42.0 },
  { name: 'Trauma, violence & safety', count: 44, percent: 29.3 },
  { name: 'Leadership, ethics & civic practice', count: 28, percent: 18.7 },
  { name: 'Program design, data & operations', count: 13, percent: 8.7 },
];

const intensiveLearning = [
  { year: '2024', title: 'FREDLA Parent Peer Support Practice Model', provider: 'The Mosaic Project', hours: '40 hours' },
  { year: '2023', title: 'NAMI Ohio Family Peer Support', provider: 'NAMI Ohio / StarkMHAR', hours: '40 hours' },
  { year: '2024', title: 'Empowering Caregivers, Strengthening Families', provider: 'R. Cassidy Seminars', hours: '10 hours' },
  { year: '2024', title: 'Exercising Leadership: Foundational Principles', provider: 'HarvardX', hours: '7 hours' },
  { year: '2024–2025', title: 'Applied Scrum & Sprint Planning', provider: 'USMx', hours: '14 hours' },
  { year: '2025', title: 'Nonprofit Capacity Building: Strategy', provider: 'OCAAR', hours: '3 hours' },
];

const credentials = [
  { title: 'Certified Family Peer Support', detail: 'FREDLA Model · FREDLA Supervision · NAMI Model' },
  { title: 'Triple P', detail: 'Level 3 Discussion Group · Level 4 Standard' },
  { title: 'CANS Assessor', detail: 'TCOM / Praed Foundation' },
];

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main className="about-page" id="main-content">
        <section className="folio leaf profile">
          <div>
            <h1>Leah Buzek</h1>
            <p>I’m Leah Buzek. I live in Ohio, play a fair amount of pool, and have a habit of turning inconvenient questions into research projects.</p>
            <p>I’m interested in how people, institutions, and systems relate to one another, particularly when the systems we’ve built to help people become part of the problem. That curiosity has taken me through family peer support, domestic violence advocacy, nonprofit development, public policy, and moral philosophy. I find the intersections between these disciplines considerably more interesting than their boundaries.</p>
            <p>I’m the founder and executive director of <a href="https://incubrighter.org/">IncuBrighter</a>, a nonprofit dedicated to developing practical responses to complex social problems. I also work with the Ohio Domestic Violence Network, where I previously served as an AmeriCorps VISTA, and am pursuing my Master of Public Service at the Clinton School of Public Service.</p>
            <p>My independent research explores caregiver trauma, institutional responsibility, power, and the ethics of human interdependence. Much of my work begins with examining whose experiences are missing from the way we understand a problem, and what might change if we accounted for them.</p>
            <p>I have a rather expansive understanding of public service. I believe love can manifest through dissent, accountability, intellectual rigor, and the painstaking work of building institutions worthy of the people who depend on them.</p>
            <Link className="inklink" href="/work/love-as-service">Read about Love as Service →</Link>
          </div>
          <Image className="portrait" src="/images/LeahBuzek.png" width={1541} height={2048} priority sizes="(max-width: 760px) 64vw, 390px" alt="Leah Buzek wearing glasses and a black hat outdoors" />
        </section>
        <section className="about-experience">
          <header className="about-section-heading about-section-heading--dark">
            <h2>Experience</h2>
            <p><Link href="/work">Browse my projects and papers →</Link></p>
          </header>
          <div className="about-timeline">
            {experience.map((item) => (
              <article key={`${item.period}-${item.role}`}>
                <div className="about-timeline__marker" aria-hidden="true" />
                <p className="about-timeline__period">{item.period}</p>
                <div>
                  <p className="about-timeline__organization">{item.organization}</p>
                  <h3>{item.role}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="about-formation">
          <header className="about-formal-header">
            <h2>Education and training</h2>
            <p>My graduate research focuses on families raising young people involved with multiple public systems.</p>
          </header>

          <div className="about-formal-grid">
            <div className="about-formation__column">
              <h3 className="about-column-title">Degrees</h3>
              <article>
                <span>In progress</span>
                <h3>Master of Public Service</h3>
                <p>University of Arkansas · Clinton School of Public Service</p>
              </article>
              <article>
                <span>2026</span>
                <h3>Bachelor of Specialized Studies</h3>
                <p>Ohio University · Applied Social Studies</p>
              </article>
            </div>

            <div className="about-formation__column">
              <h3 className="about-column-title">Leadership development</h3>
              <article>
                <span>May 2025</span>
                <h3>NEW Leadership Ohio</h3>
                <p>A residential public-leadership institute focused on women in politics, policymaking, skill-building, and leadership practice.</p>
                <a href="https://wgss.osu.edu/newleadershipohio" target="_blank" rel="noreferrer">
                  Program information <ArrowUpRightIcon />
                </a>
              </article>
              <article>
                <span>Spring 2026</span>
                <h3>Leadership Stark County Spotlight</h3>
                <p>A community leadership program centered on personal strengths, local institutions, service, and meaningful civic connection.</p>
                <a href="https://leadershipstarkcounty.org/course/spotlight/" target="_blank" rel="noreferrer">
                  Program information <ArrowUpRightIcon />
                </a>
              </article>
            </div>

            <div className="about-formation__column about-formation__column--credentials">
              <h3 className="about-column-title">Credentials</h3>
              {credentials.map((credential) => (
                <article key={credential.title}>
                  <span>Training</span>
                  <h3>{credential.title}</h3>
                  <p>{credential.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="about-learning">
          <details className="learning-record">
            <summary>Professional development · 150 trainings</summary>
          <div className="about-learning__intensives">
            <div className="about-topic-panel">
              <h3 className="about-subsection-title">Training distribution</h3>
              <p className="about-topic-note">
                Share of the 150-record archive tagged within each domain. Trainings can span more
                than one topic, so the percentages intentionally overlap.
              </p>
              <div className="about-topic-distribution">
                {trainingTopics.map((topic) => (
                  <article key={topic.name}>
                    <div>
                      <h3>{topic.name}</h3>
                      <span>{topic.count} trainings</span>
                    </div>
                    <strong>{topic.percent.toFixed(1)}%</strong>
                    <div className="about-topic-bar" aria-hidden="true">
                      <i style={{ width: `${topic.percent}%` }} />
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="about-intensive-column">
              <h3 className="about-subsection-title">Selected intensive learning</h3>
              <div className="about-intensive-list">
                {intensiveLearning.map((item) => (
                  <article key={`${item.title}-${item.year}`}>
                    <span>{item.year}</span>
                    <div><h3>{item.title}</h3><p>{item.provider}</p></div>
                    <strong>{item.hours}</strong>
                  </article>
                ))}
              </div>
            </div>
          </div>
          </details>
        </section>
        <section className="leaf folio split" id="organizations">
          <div><h2>Organizations I’ve worked with</h2><Link className="inklink" href="/connect">Get in touch →</Link></div>
          <div className="contents">
            <Link href="/work/new-directions">New Directions · Strategic planning →</Link>
            <a href="https://odvn.org">Ohio Domestic Violence Network ↗</a>
            <a href="https://a11yofstark.org">Stark A11y ↗</a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
