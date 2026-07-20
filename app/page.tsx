import Link from "next/link";
import { ReportCard } from "@/components/ReportCard";
import { reports } from "@/data/reports";

export default function HomePage() {
  const verifiedCount = reports.filter((r) => r.status === "verified").length;
  const pendingCount = reports.filter((r) =>
    ["context-needed", "unverified"].includes(r.status)
  ).length;

  return (
    <>
      <section className="hero">
        <div className="shell heroGrid">
          <div>
            <p className="eyebrow">Open-source public-interest research</p>
            <h1>
              Not left. Not right.
              <br />
              <em>Source first.</em>
            </h1>
            <p className="heroCopy">
              A transparent evidence archive for claims, speeches, protests,
              political narratives, and media framing—built by Kunal.
            </p>
            <div className="heroActions">
              <Link className="button buttonPrimary" href="#reports">
                Explore reports
              </Link>
              <Link className="button" href="/methodology">
                Read methodology
              </Link>
            </div>
          </div>
          <aside className="evidencePanel" aria-label="Editorial principles">
            <p className="panelNumber">01</p>
            <h2>Every verdict must be reproducible.</h2>
            <ul>
              <li>Original media before reactions</li>
              <li>Full context before clipped quotes</li>
              <li>Official position ≠ guest speaker</li>
              <li>Corrections stay public</li>
            </ul>
          </aside>
        </div>
      </section>

      <section className="metrics">
        <div className="shell metricGrid">
          <div><strong>{reports.length}</strong><span>Evidence files</span></div>
          <div><strong>{verifiedCount}</strong><span>High-confidence finding</span></div>
          <div><strong>{pendingCount}</strong><span>Still under verification</span></div>
          <div><strong>100%</strong><span>Sources visible</span></div>
        </div>
      </section>

      <section className="shell section" id="reports">
        <div className="sectionHead">
          <div>
            <p className="eyebrow">Current investigations</p>
            <h2>Claims under examination</h2>
          </div>
          <p>
            Status labels describe the evidence, not whether a reader should
            politically agree with the speaker.
          </p>
        </div>
        <div className="reportGrid">
          {reports.map((report) => (
            <ReportCard key={report.slug} report={report} />
          ))}
        </div>
      </section>

      <section className="shell callout">
        <p className="eyebrow">Project standard</p>
        <h2>Evidence can support criticism. Hatred cannot replace evidence.</h2>
        <p>
          Reports may scrutinise CJP, RSS, governments, activists, parties,
          journalists, and institutions. They must never generalise guilt to a
          religion or community.
        </p>
      </section>
    </>
  );
}
