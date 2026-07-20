import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { reports, getReport } from "@/data/reports";
import { StatusBadge } from "@/components/StatusBadge";

export function generateStaticParams() {
  return reports.map((report) => ({ slug: report.slug }));
}

export default async function ReportPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const report = getReport(slug);
  if (!report) notFound();

  return (
    <article className="shell reportPage">
      <Link className="backLink" href="/#reports">← All reports</Link>

      <header className="reportHeader">
        <div className="cardMeta">
          <StatusBadge status={report.status} />
          <span>Confidence: {report.confidence}</span>
          <span>Reviewed: {report.lastReviewed}</span>
        </div>
        <h1>{report.title}</h1>
        <p>{report.summary}</p>
      </header>

      <figure className="reportMedia">
        <div className="reportMediaFrame">
          <Image
            src={report.image.src}
            alt={report.image.alt}
            fill
            priority
            sizes="(max-width: 1180px) 100vw, 1180px"
            style={{ objectPosition: report.image.position }}
          />
        </div>
        <figcaption>
          <span>{report.image.caption}</span>
          <span className="mediaCredit">
            Photo: {report.image.credit} ·{" "}
            <a href={report.image.sourceUrl}>Wikimedia Commons</a> ·{" "}
            <a href={report.image.licenceUrl}>{report.image.licence}</a>
          </span>
        </figcaption>
      </figure>

      <div className="verdictGrid">
        <section>
          <p className="eyebrow">Claim</p>
          <p>{report.claim}</p>
        </section>
        <section>
          <p className="eyebrow">Finding</p>
          <p>{report.finding}</p>
        </section>
      </div>

      <div className="articleGrid">
        <div className="articleBody">
          {report.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
        </div>

        <aside className="sourceRail">
          <h2>Source register</h2>
          <ol>
            {report.sources.map((source) => (
              <li key={source.url}>
                <span className="sourceType">{source.type}</span>
                <a href={source.url}>{source.title}</a>
                <small>{source.publisher}</small>
                <p>{source.note}</p>
              </li>
            ))}
          </ol>
        </aside>
      </div>

      <section className="whyBox">
        <p className="eyebrow">Why this distinction matters</p>
        <p>{report.whyItMatters}</p>
      </section>
    </article>
  );
}
