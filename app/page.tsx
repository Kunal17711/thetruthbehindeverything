import Link from "next/link";
import { ReportCard } from "@/components/ReportCard";
import { EvidenceFlow } from "@/components/EvidenceVisuals";
import { getSiteMetrics, reports, reportTopics } from "@/data/reports";

export default function HomePage() {
  const metrics = getSiteMetrics();
  const stats = [
    [metrics.investigations, "Investigations"], [metrics.claims, "Claims examined"],
    [metrics.primarySources, "Primary / official sources"], [metrics.independentSources, "Independent sources"],
    [metrics.verified, "Verified findings"], [metrics.unverified, "Unverified claims"],
    [metrics.corrections, "Corrections published"], [metrics.lastUpdated, "Last research update"]
  ];
  const topics = Array.from(new Map(Object.values(reportTopics).map((topic) => [topic.slug, topic])).values());

  return <>
    <section className="hero"><div className="shell heroGrid"><div><p className="eyebrow">Independent visual investigations</p><h1>The truth is rarely contained in a <em>viral clip.</em></h1><p className="heroCopy">We investigate public claims, speeches, protests, political narratives, institutions, and media framing through primary evidence, transparent sourcing, and visible uncertainty.</p><div className="heroActions"><Link className="button buttonPrimary" href="/investigations">Explore investigations</Link><Link className="button" href="/methodology">View methodology</Link><Link className="textButton" href="/sources">Browse sources →</Link></div></div><aside className="evidencePanel" aria-label="How a viral claim becomes a verdict"><div className="evidenceStack"><div><small>01 · Viral claim</small><strong>What was actually said?</strong></div><div><small>02 · Original source</small><strong>Full media + date + speaker</strong></div><div><small>03 · Context layer</small><strong>Before, after, counter-evidence</strong></div><div className="stackVerdict"><small>04 · Current verdict</small><strong>Transparent confidence</strong></div></div></aside></div></section>
    <section className="metrics" aria-labelledby="metrics-title"><div className="shell"><p className="eyebrow" id="metrics-title">Live repository record</p><div className="metricGrid">{stats.map(([value,label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div><p className="metricNote">Calculated from published repository content. No traffic, reach, or impact figures are estimated.</p></div></section>
    <section className="shell section" id="reports"><div className="sectionHead"><div><p className="eyebrow">Case files</p><h2>Featured investigations</h2></div><p>Verdicts describe the evidence currently available—not whether a reader should politically agree with a person or organisation.</p></div><div className="reportGrid">{reports.map((report) => <ReportCard key={report.slug} report={report} />)}</div></section>
    <section className="processSection"><div className="shell"><div className="sectionHead"><div><p className="eyebrow">Reproducible method</p><h2>How we investigate</h2></div><p>Each step is visible so readers can challenge a conclusion at the evidence level.</p></div><EvidenceFlow /></div></section>
    <section className="shell section"><div className="sectionHead"><div><p className="eyebrow">Topic desk</p><h2>Follow the evidence by subject</h2></div><Link className="textButton" href="/topics">View all topics →</Link></div><div className="topicGrid">{topics.map((topic, index) => <Link className="topicCard" href={`/topics/${topic.slug}`} key={topic.slug}><span>0{index+1}</span><h3>{topic.label}</h3><p>{topic.description}</p></Link>)}</div></section>
    <section className="shell callout"><p className="eyebrow">Editorial safeguard</p><h2>Evidence can support criticism. Hatred cannot replace evidence.</h2><p>Reports scrutinise claims, office-holders, organisations, movements, institutions, and media framing. They do not assign collective guilt to any religion, caste, ethnicity, or community.</p></section>
  </>;
}
