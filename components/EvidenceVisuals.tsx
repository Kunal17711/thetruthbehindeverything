import type { Report } from "@/data/reports";

const typeLabels: Record<string, string> = {
  primary: "Original / primary",
  official: "Official",
  wire: "Independent wire",
  news: "Reported evidence",
  "fact-check": "Evidence-led fact-check"
};

export function EvidenceFlow() {
  const steps = [
    ["01", "Locate original", "Find the full recording, post, document, or judgment."],
    ["02", "Fix attribution", "Identify speaker, role, date, venue, and organisational authority."],
    ["03", "Recover context", "Read before and after the viral excerpt; record edits and omissions."],
    ["04", "Cross-check", "Compare primary evidence with independent corroboration and counter-evidence."],
    ["05", "Publish carefully", "Assign verdict, confidence, limitations, editor, and correction path."]
  ];
  return (
    <ol className="processFlow" aria-label="Investigation process">
      {steps.map(([number, title, text]) => (
        <li key={number}>
          <span>{number}</span><strong>{title}</strong><p>{text}</p>
        </li>
      ))}
    </ol>
  );
}

export function SourceDistribution({ report }: { report: Report }) {
  const counts = Object.entries(
    report.sources.reduce<Record<string, number>>((acc, source) => {
      acc[source.type] = (acc[source.type] ?? 0) + 1;
      return acc;
    }, {})
  );
  const max = Math.max(...counts.map(([, count]) => count), 1);
  return (
    <figure className="dataFigure">
      <figcaption><strong>Source-role distribution</strong><span>Counted from the visible source register; no credibility score is invented.</span></figcaption>
      <div className="barChart" role="img" aria-label={counts.map(([type, count]) => `${typeLabels[type] ?? type}: ${count}`).join(", ")}>
        {counts.map(([type, count]) => (
          <div className="barRow" key={type}>
            <span>{typeLabels[type] ?? type}</span>
            <div><i style={{ width: `${(count / max) * 100}%` }} /></div>
            <b>{count}</b>
          </div>
        ))}
      </div>
      <table className="srOnly"><caption>Source-role counts</caption><tbody>{counts.map(([type, count]) => <tr key={type}><th>{typeLabels[type] ?? type}</th><td>{count}</td></tr>)}</tbody></table>
    </figure>
  );
}

export function EvidenceMap({ report }: { report: Report }) {
  return (
    <section className="visualPanel" aria-labelledby="evidence-map-title">
      <div className="visualHead"><p className="eyebrow">Evidence dependency map</p><h2 id="evidence-map-title">How the finding is connected</h2></div>
      <div className="mindMap" role="img" aria-label="Claim connects to the current finding, which is supported by the listed source records">
        <div className="mapNode claimNode"><small>Claim</small><strong>{report.claim}</strong></div>
        <div className="mapConnector" aria-hidden="true">Evidence review →</div>
        <div className="mapNode findingNode"><small>Current finding</small><strong>{report.finding}</strong></div>
        <div className="mapSources">
          {report.sources.map((source) => <a key={source.url} href={source.url} rel="noreferrer"><small>{typeLabels[source.type] ?? source.type}</small>{source.publisher}</a>)}
        </div>
      </div>
      <details className="accessibleAlternative"><summary>Read this map as a list</summary><p>The report tests the exact claim against {report.sources.length} visible source records. The result is the current finding above. Each source link opens the evidence record used in that assessment.</p></details>
    </section>
  );
}

export function AttributionLadder() {
  const levels = ["Official written organisational demand", "Authorised organiser statement", "Invited guest or allied politician", "Attendee slogan or placard", "Viral content with unidentified origin", "Fabricated or materially edited content"];
  return <ol className="attributionLadder">{levels.map((level, index) => <li key={level}><span>{index + 1}</span>{level}</li>)}</ol>;
}
