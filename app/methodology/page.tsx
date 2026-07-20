const rules = [
  {
    title: "1. Preserve the original",
    text: "Archive the full video, post, speech, document, date, venue, and speaker identity. Reactions and reposts are not substitutes."
  },
  {
    title: "2. Attribute precisely",
    text: "Separate an organiser’s formal position from a guest speaker, supporter, protest attendee, or unrelated political ally."
  },
  {
    title: "3. Show competing evidence",
    text: "Present the strongest supporting and contradicting evidence. Do not hide inconvenient facts."
  },
  {
    title: "4. Label uncertainty",
    text: "Use Verified, Misleading, Context needed, Unverified, or Mixed evidence. Never force a verdict to fit a political preference."
  },
  {
    title: "5. Correct publicly",
    text: "Maintain a visible changelog with the old wording, new wording, reason, editor, and date."
  },
  {
    title: "6. Protect communities",
    text: "Investigate public actors and institutions without assigning collective guilt to Hindus, Muslims, or any protected group."
  }
];

export default function MethodologyPage() {
  return (
    <div className="shell reportPage">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Methodology" }]} />
      <header className="reportHeader narrow">
        <p className="eyebrow">Editorial constitution</p>
        <h1>How a claim earns a verdict</h1>
        <p>
          The project is designed so that another researcher can reproduce,
          challenge, or correct every conclusion.
        </p>
      </header>

      <div className="methodGrid">
        {rules.map((rule) => (
          <section key={rule.title}>
            <h2>{rule.title}</h2>
            <p>{rule.text}</p>
          </section>
        ))}
      </div>

      <section className="callout">
        <p className="eyebrow">Source hierarchy</p>
        <h2>Primary evidence first</h2>
        <p>
          Original recordings, official documents, court judgments, data
          releases, and verified accounts come first. Wire services and
          reputable reporting add independent context. Opinion pieces and
          partisan posts are labelled—not silently treated as facts.
        </p>
      </section>
    </div>
  );
}
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Research methodology",
  description: "Source hierarchy, two-source rule, attribution ladder, verdict definitions, and correction safeguards.",
  alternates: { canonical: "/methodology" }
};
