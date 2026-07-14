import Link from "next/link";
import { interests, journey, profile, skills } from "../content";

export const metadata = { title: "Résumé — Shine Kyaw", description: "Résumé overview for Shine Kyaw." };

export default function ResumePage() {
  return <main className="resume-page">
    <header className="resume-page-nav"><Link href="/">← Portfolio</Link><p className="print-note">Use your browser’s print option to save as PDF</p></header>
    <article className="resume-sheet">
      <header className="resume-header"><div><p>Student · Researcher · Builder</p><h1>{profile.name}</h1></div><address>{profile.location}<br/><a href={`mailto:${profile.email}`}>{profile.email}</a></address></header>
      <section><h2>Profile</h2><p className="resume-lead">Curious, analytical, and execution-focused student exploring business, economics, investing, entrepreneurship, artificial intelligence, and technology through practical projects.</p></section>
      <section><h2>Education & experience</h2><div className="resume-entries">{journey.map((item,i)=><div className="resume-entry" key={i}><p>{item.date}<small>{item.type}</small></p><div><h3>{item.title}</h3><strong>{item.place}</strong><p>{item.text}</p></div></div>)}</div></section>
      <section><h2>Capabilities</h2><div className="resume-skill-grid">{skills.map(group=><div key={group.title}><h3>{group.title}</h3><p>{group.current.join(" · ")}</p></div>)}</div></section>
      <section><h2>Interests</h2><p>{interests.join(" · ")}</p></section>
      <footer>This résumé intentionally retains placeholders until verified education and experience details are added.</footer>
    </article>
  </main>;
}
