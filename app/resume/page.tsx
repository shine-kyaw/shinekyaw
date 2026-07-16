import Link from "next/link";
import { interests, journey, profile, skills } from "../content";

export const metadata = { title: "Résumé — Shine Kyaw", description: "Résumé overview for Shine Kyaw." };

export default function ResumePage() {
  return <main className="resume-page">
    <header className="resume-page-nav"><Link href="/">← Portfolio</Link><p className="print-note">Use your browser’s print option to save as PDF</p></header>
    <article className="resume-sheet">
      <header className="resume-header"><div><p>Student · Researcher · Builder</p><h1>{profile.name}<small>{profile.chineseName}</small></h1></div><address>{profile.location}<br/><a href={`mailto:${profile.email}`}>{profile.email}</a><br/><a href={`mailto:${profile.secondaryEmail}`}>{profile.secondaryEmail}</a></address></header>
      <section><h2>Profile</h2><p className="resume-lead">Curious, analytical, and execution-focused student exploring business, economics, investing, entrepreneurship, artificial intelligence, and technology through practical projects.</p></section>
      <section><h2>Education & experience</h2><div className="resume-entries">{journey.map((item,i)=><div className="resume-entry" key={i}><p>{item.date}<small>{item.type}</small></p><div><h3>{item.title}</h3><strong>{item.place}</strong><p>{item.text}</p></div></div>)}</div></section>
      <section><h2>Capabilities</h2><div className="resume-skill-grid">{skills.map(group=><div key={group.title}><h3>{group.title}</h3><p>{group.current.join(" · ")}</p></div>)}</div></section>
      <section><h2>Awards & recognition</h2><div className="resume-entries"><div className="resume-entry"><p>April 2025<small>Honorable Mention</small></p><div><h3>MYMUN at Yangon International School</h3><strong>Human Rights Council · Kingdom of the Netherlands</strong><p>Recognized at my debut conference for research, diplomacy, public speaking, and active committee participation.</p></div></div><div className="resume-entry"><p>April 2026<small>Honorable Mention</small></p><div><h3>MYMUN at the International School Yangon</h3><strong>Fictional Committee · Nick Wilde</strong><p>Highest committee point total: 128 recorded points, including 16 speeches, 54 points of information, and six directives.</p></div></div></div></section>
      <section><h2>Awards & recognition</h2><div className="resume-entries"><div className="resume-entry"><p>Since Grade 5<small>Mathematics</small></p><div><h3>Johns Hopkins Center for Talented Youth</h3><strong>99th percentile mathematics · Grade 7 Honors Mathematics in Grade 5</strong><p>Admitted to the Center for Talented Youth and consistently studied mathematics two grade levels above school level.</p></div></div><div className="resume-entry"><p>April 2025<small>Honorable Mention</small></p><div><h3>MYMUN at Yangon International School</h3><strong>Human Rights Council · Kingdom of the Netherlands</strong><p>Recognized at my debut conference for research, diplomacy, public speaking, and active committee participation.</p></div></div><div className="resume-entry"><p>April 2026<small>Honorable Mention</small></p><div><h3>MYMUN at the International School Yangon</h3><strong>Fictional Committee · Nick Wilde</strong><p>Highest committee point total: 128 recorded points, including 16 speeches, 54 points of information, and six directives.</p></div></div><div className="resume-entry"><p>2025<small>Shortlisted</small></p><div><h3>John Locke Global Essay Competition</h3><strong>Economics · Question 3: “What is your fair share?”</strong><p>Shortlisted for an economics essay responding to the competition question.</p></div></div></div></section>
      <section><h2>Interests</h2><p>{interests.join(" · ")}</p></section>
      <footer>This résumé intentionally retains placeholders until verified education and experience details are added.</footer>
    </article>
  </main>;
}
