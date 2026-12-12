import Link from 'next/link';
import { readFileSync } from 'node:fs';
import { SiteFooter, SiteHeader } from '../../components/SiteChrome';
import { socialImage } from '../../lib/site-metadata';

const title = 'Speaking — Leah Buzek';
const description = 'Invite Leah Buzek to speak about public service, family caregiving, advocacy and rural Ohio.';
export const metadata = {
  title, description, alternates: { canonical: '/speaking' },
  openGraph: { title, description, url: '/speaking', type: 'website', images: [socialImage] },
};

const topics = [
  ['Service Is Not Value-Neutral', 'Public service and advocacy', 'If speaking up is political, what is staying quiet? We’ll look at a decision an agency might call neutral and trace who benefits from leaving it alone.'],
  ['Experts by Experience', 'Nonprofits and advisory boards', 'Bring an invitation you’ve sent to a survivor, parent or community member. Could they tell from reading it what they get to decide, what they’ll be paid and who owns the result?'],
  ['When Care Becomes Invisible', 'Family support and behavioral health', 'Put a school plan and a treatment plan on the same calendar. We’ll look at the work both teams have assigned to a caregiver and the questions missing from each plan.'],
  ['Making Care Operational', 'Program staff and funders', 'An organization wants parents at the table. Who set the meeting time? Who pays for child care? We’ll follow one promise through a budget and a schedule.'],
  ['Rural Is Not a Footnote', 'Organizers and rural communities', 'Try making a list of the people who can get a room full of neighbors together. Compare it with the official list of community leaders. Who did we miss?'],
  ['Two Things Can Be True', 'Facilitators and public leaders', 'We’ll take a disagreement apart, identify which claims can both be true and decide what evidence would change our minds.'],
  ['From Institutions to Households', 'Youth diversion and juvenile justice', 'A diversion program counts a placement avoided. What happens to the work that placement would have covered? A discussion about which outcomes get measured and whose labor disappears.'],
];

const recording = '/videos/resiliency%20ring%20%20-%20Trim.mp4';
const inquiry = '/connect?type=speaking&from=%2Fspeaking#inquiry';

export default function SpeakingPage() {
  const cues = readFileSync('public/resiliency-ring.vtt', 'utf8').trim().split(/\n\n+/).slice(1);
  const transcript = cues.map(cue => cue.split('\n').slice(1).join(' ')).join(' ');
  return <>
    <SiteHeader />
    <main id="main-content" className="folio">
      <section className="leaf stage">
        <p className="rubric">Speaking · Featured plenary</p>
        <h1>Hope should not be the price of admission to conversations about injustice.</h1>
        <div className="split">
          <div><h2>Sitting in the Ick</h2><p>Rage, Grief, and Heartache in Public Service and Advocacy</p></div>
          <div><p>What happens when the person you’ve invited to tell their story is still furious? How much of that story will they have to leave out to give your audience a hopeful ending?</p>
          <p>I give keynotes, participate in panels and lead workshops.</p>
          <Link href={inquiry} className="inklink">Invite me to speak →</Link></div>
        </div>
      </section>
      <section className="paper" id="speaking-recording">
        <div className="leaf media">
          <div><p className="rubric">Ohio Youth MOVE · 2024</p><h2>Resiliency Ring</h2>
          <p>We talk a lot about prevention. What do we offer a family after something has already happened?</p>
          <p className="fine">This recording discusses the online exploitation of children. About five minutes.</p></div>
          <div>
            <video controls preload="metadata" playsInline aria-label="Leah Buzek at the 2024 Resiliency Ring">
              <source src={recording} type="video/mp4" />
              <track kind="captions" srcLang="en" label="English" src="/resiliency-ring.vtt" default />
              <a href={recording}>Open recording</a>
            </video>
            <details data-nosnippet=""><summary>Read the transcript</summary>
              <p className="fine">Transcribed from the recording. Some names are unclear.</p>
              {transcript.split(/ (?=In my experience,|I ended up|It is traumatizing|I have been|When we talk|I want to conclude|I urge you)/).map((p,i) => <p key={i}>{p}</p>)}
            </details>
          </div>
        </div>
      </section>
      <section className="leaf split discussions"><div><h2>Other talks</h2>
        <a className="inklink" href="mailto:LeahGBuzek@gmail.com?subject=Speaking%20inquiry">Email me directly ↗</a></div>
        <div>{topics.map(([name,audience,body]) => <details key={name}>
          <summary>{name}</summary><p className="rubric">{audience}</p><p>{body}</p>
          <Link href={inquiry} className="inklink">Ask about this talk →</Link>
        </details>)}</div>
      </section>
      <section className="paper"><div className="leaf split"><h2>Selected appearances</h2>
        <div><p><strong>2026</strong> · Family Peers for Hope and the FREDLA Parent Peer Support Provider Learning Community, TRACEs presentations</p>
        <p><strong>2025</strong> · Courage to Caregivers Summit, TRACEs of Care</p>
        <p><strong>2025</strong> · UConn Training Institutes, Calling It What It Is (poster)</p>
        <p><strong>2024</strong> · OhioPRO Summit, panel on multi-system youth caregiving</p></div></div>
      </section>
    </main><SiteFooter />
  </>;
}
