import Link from "next/link";
import Image from "next/image";
import { StatusBadge } from "./StatusBadge";
import type { Report } from "@/data/reports";

export function ReportCard({ report }: { report: Report }) {
  return (
    <article className="reportCard">
      <Link className="cardImage" href={`/reports/${report.slug}`} tabIndex={-1} aria-hidden="true">
        <Image
          src={report.image.src}
          alt=""
          fill
          sizes="(max-width: 820px) 100vw, 50vw"
          style={{ objectPosition: report.image.position }}
        />
      </Link>
      <div className="cardMeta">
        <StatusBadge status={report.status} />
        <span>{report.lastReviewed}</span>
      </div>
      <h3>
        <Link href={`/reports/${report.slug}`}>{report.title}</Link>
      </h3>
      <p>{report.summary}</p>
      <div className="tagRow">
        {report.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
      <Link className="textLink" href={`/reports/${report.slug}`}>
        Read evidence file →
      </Link>
    </article>
  );
}
