import Link from "next/link";
import Image from "next/image";
import { StatusBadge } from "./StatusBadge";
import { getReportMetrics, reportTopics, type Report } from "@/data/reports";

export function ReportCard({ report }: { report: Report }) {
  const metrics = getReportMetrics(report);
  const topic = reportTopics[report.slug];
  return (
    <article className="reportCard">
      <Link className="cardImage" href={`/investigations/${report.slug}`} tabIndex={-1} aria-hidden="true">
        <Image
          src={report.image.src}
          alt=""
          fill
          sizes="(max-width: 820px) 100vw, 50vw"
          style={{ objectPosition: report.image.position }}
        />
      </Link>
      <div className="cardMeta"><span className="topicLabel">{topic.label}</span>
        <StatusBadge status={report.status} />
        <span>{report.lastReviewed}</span>
      </div>
      <h3>
        <Link href={`/investigations/${report.slug}`}>{report.title}</Link>
      </h3>
      <p>{report.summary}</p>
      <div className="cardStats"><span>{metrics.sourceCount} sources</span><span>{metrics.primaryCount} primary / official</span><span>{metrics.readingMinutes} min read</span></div><div className="tagRow">
        {report.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
      <Link className="textLink" href={`/investigations/${report.slug}`}>
        Read evidence file →
      </Link>
    </article>
  );
}
