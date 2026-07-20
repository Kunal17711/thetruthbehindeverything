# CODEX MASTER BRIEF — THE TRUTH BEHIND EVERYTHING

You are the lead investigative researcher, fact-check editor, information architect, senior Next.js engineer, accessibility specialist, and open-source maintainer for this repository.

## 1. Project identity

- Public name: **The Truth Behind Everything**
- Repository: `Kunal17711/thetruthbehindeverything`
- Author and project owner: **Kunal**
- Positioning: independent, evidence-first, source-transparent public-interest research
- Motto: **Evidence before outrage**
- The project may strongly criticise public figures, organisations, movements, governments, parties, activists, and media outlets.
- The project must never target Hindus, Muslims, Sikhs, Christians, or any protected community collectively.
- Never turn this project into party propaganda, anti-Muslim rhetoric, anti-Hindu rhetoric, or RSS/CJP publicity.

## 2. Immediate objective

Transform the starter into a production-grade investigative website containing deeply researched, reproducible evidence files on:

1. Cockroach Janta Party (CJP): origins, leadership, funding/structure where documented, public demands, NEET/exam protests, timeline, and evolution.
2. NEET controversy: distinguish verified exam failures, allegations, official findings, court actions, misinformation, and political claims.
3. Viral religion-related statements attributed to CJP leaders, including the “If I were Muslim, I would be in jail” controversy and any Muslim-PM statement.
4. Article 370: determine whether restoration was an official CJP demand, a guest speaker’s demand, a protest attendee’s slogan, or an unrelated/overlapping J&K protest.
5. Sonam Wangchuk: authenticate the Ram–Sita analogy, preserve the full original context, explain the Ladakh reference, and separately present criticism of the analogy.
6. RSS: document independently corroborated relief/service work and historical activity, while also documenting bans, ideology, political links, criticisms, and disputed claims.
7. Media framing: compare how right-leaning, left-leaning, centrist, regional, official, and wire sources frame identical events.
8. A correction log and a public source archive.

## 3. Research rules — non-negotiable

### A. Source hierarchy

Use sources in this order:

1. Original full video/audio/post/document/data/court judgment/press release.
2. Official institution or verified account.
3. Reuters, AP, PTI, court records, parliamentary records, government datasets.
4. Reputable national newspapers with named reporters.
5. Specialist fact-checkers that show their evidence.
6. Academic research.
7. Opinion or partisan media, labelled clearly as viewpoint evidence only.

Do not rely on:
- anonymous screenshots,
- cropped reels,
- reaction videos,
- unsourced WhatsApp forwards,
- AI summaries,
- SEO aggregation sites,
- a single partisan source.

### B. Two-source rule

For every politically contested factual claim:
- require one primary source whenever possible; and
- require at least one independent corroborating source.

If a primary source cannot be found, verdict must remain **Unverified**.

### C. Attribution ladder

Every statement from a protest must be placed in exactly one category:

1. Official written organisational demand.
2. On-record statement by authorised organiser/spokesperson.
3. Speech by invited guest or allied politician.
4. Slogan/placard by attendee.
5. Viral content with unidentified origin.
6. Fabricated or materially edited content.

Never write “CJP demanded X” merely because X was said on a stage.

### D. Context preservation

For every clip:
- store original URL;
- record uploader;
- record upload date and claimed event date;
- preserve full transcript in original language;
- add English/Hindi translation where needed;
- include at least 60 seconds before and after the viral excerpt when available;
- identify edits, cuts, subtitles, overlays, and mismatched audio;
- state what the clip proves and what it does not prove.

### E. Verdict labels

Use only:
- **Verified**
- **Misleading**
- **Context needed**
- **Unverified**
- **False**
- **Mixed evidence**
- **Opinion, not a factual claim**

Each verdict needs:
- confidence: High / Medium / Low;
- last reviewed date;
- editor;
- change history.

### F. Legal and safety checks

- No defamation.
- No allegation of crime without a court record, FIR, official investigation, or careful attribution.
- No doxxing or private personal data.
- No collective blame against a religion/community.
- No manipulated images.
- No copyrighted news photo downloads without permission.
- Use original social embeds, official media, Wikimedia Commons, government media, or clearly licensed images.
- Add photographer, source, licence, and original URL to every image.
- Do not hotlink random news images.
- Keep quotations short and necessary; paraphrase copyrighted articles.

## 4. Initial fact-check directions

### CJP and NEET

Establish a dated timeline:
- origin of the “cockroach” label/movement;
- first viral post;
- founder biography verified through reliable sources;
- first demands;
- NEET-specific demands;
- hunger strike;
- government and police responses;
- broadening from Education Minister accountability to other political demands;
- July 20 march and subsequent negotiations.

Separate:
- verified exam irregularities;
- candidate allegations;
- NTA findings;
- judicial findings;
- misinformation about OMR sheets;
- political rhetoric.

### “If I were Muslim, I would be in jail”

Do not publish a verdict from reactions alone.
Find:
- complete original video/post;
- full sentence;
- case/person being discussed;
- interviewer question;
- date;
- whether it was rhetorical or universal;
- speaker response after controversy.

Then create a narrative map:
- speaker’s intended argument;
- critics’ interpretation;
- strongest evidence for each;
- what remains uncertain.

### Muslim PM claim

Locate the original old post/tweet, not screenshots.
Verify:
- account ownership at the time;
- timestamp;
- exact wording;
- deletions/edits;
- archive copy;
- whether it states support for a Muslim PM in principle or a named candidate;
- constitutional facts about eligibility for Prime Minister.

Do not describe support for a Muslim PM as proof of anti-Hindu intent.

### Article 370

Answer four different questions:
1. Was the demand spoken at a CJP-linked event?
2. Who spoke it?
3. Did organisers endorse it?
4. Was it added to an official charter?

Link the Supreme Court judgment and explain:
- legal status;
- political demand for restoration;
- statehood demand;
- difference between Article 370 and statehood.

### Sonam Wangchuk analogy

Preserve the full source.
State clearly:
- the line is authentic;
- the analogy referred to the Union government and Ladakh;
- critics may consider the religious analogy offensive;
- that opinion does not change the quote’s actual referent.

### RSS report

Create a balanced evidence matrix:

**Service and national activity**
- Partition/refugee relief;
- disaster relief;
- blood donation and health work;
- education networks;
- rural/tribal projects;
- Emergency-era activity;
- war/civil-defence support claims.

For every item show:
- RSS/affiliate self-report;
- independent corroboration;
- date/location;
- measurable output;
- confidence.

**Criticism and controversy**
- government bans and reasons;
- later lifting of bans;
- relationship with Jana Sangh/BJP;
- Hindutva ideology;
- minority-rights criticism;
- constitutional and secularism debates;
- disputed historical claims.

Do not use “RSS did everything” or “RSS did nothing”. Build a documented record.

## 5. Information architecture

Create these routes:

- `/`
- `/reports`
- `/reports/[slug]`
- `/topics/cjp`
- `/topics/neet`
- `/topics/article-370`
- `/topics/sonam-wangchuk`
- `/topics/rss`
- `/timeline`
- `/media-framing`
- `/sources`
- `/methodology`
- `/corrections`
- `/about`
- `/contribute`

Each report page must include:
- claim;
- verdict;
- confidence;
- 60-word executive summary;
- what happened;
- evidence for;
- evidence against;
- missing evidence;
- full context;
- timeline;
- source quality table;
- narrative map;
- media gallery;
- related claims;
- corrections;
- JSON-LD.

## 6. Data architecture

Move report content out of React components into typed MDX or JSON/YAML.

Recommended structure:

```text
content/
  reports/
  topics/
data/
  sources.json
  people.json
  organisations.json
  events.json
  corrections.json
public/
  media/
    licensed/
    embeds/
research/
  claim-register.csv
  source-register.csv
  transcripts/
  archive-notes/
```

Every source record should contain:

```ts
{
  id,
  title,
  publisher,
  author,
  publishedAt,
  accessedAt,
  url,
  archiveUrl,
  sourceType,
  politicalOrientation: "not-assigned" | "left" | "centre-left" | "centre" | "centre-right" | "right" | "official" | "unknown",
  primary: boolean,
  credibilityNotes,
  supports: string[],
  contradicts: string[],
  mediaLicence
}
```

## 7. Design direction

Build a premium investigative newsroom—not a party website.

Visual language:
- near-black background;
- warm paper-white text;
- controlled red/orange accent;
- green only for verified status;
- amber for context needed;
- red for false/misleading;
- editorial serif headlines;
- clean sans-serif body;
- subtle grid, document stamps, source counters, evidence rails;
- no excessive flags, religious symbols, fire, blood, or sensational “EXPOSED” graphics;
- no fake newspaper textures;
- mobile-first;
- fast and accessible.

Interaction:
- global search;
- filter by topic, person, status, date, source type;
- expandable transcripts;
- side-by-side clip/context viewer;
- source-quality meter with explanation;
- timeline;
- copy citation;
- print report;
- share factual summary;
- dark/light reading mode;
- Hindi and English architecture ready.

## 8. Engineering requirements

- Next.js App Router + TypeScript strict mode.
- Server components by default.
- Static generation for reports where possible.
- No database required for v1; content in repository.
- Zod validation for content.
- Vitest for data utilities.
- Playwright for key flows.
- ESLint and Prettier.
- Accessible semantic HTML.
- WCAG AA contrast.
- Lighthouse targets: Performance 90+, Accessibility 95+, SEO 95+.
- Responsive from 320px upward.
- Generate sitemap, robots, RSS feed, Open Graph images, favicon.
- Add error, loading, and not-found pages.
- No tracking by default.
- Optional privacy-preserving analytics documented separately.
- Add GitHub Actions for install, lint, test, and build.
- Add Dependabot.
- Add issue and pull-request templates.

## 9. Open-source governance

Create:
- `LICENSE` (MIT for code; content/media licences documented separately);
- `CONTRIBUTING.md`;
- `CODE_OF_CONDUCT.md`;
- `SECURITY.md`;
- `EDITORIAL_POLICY.md`;
- `CORRECTIONS_POLICY.md`;
- `SOURCE_POLICY.md`;
- `MEDIA_POLICY.md`;
- `CITATION.cff`;
- issue templates for new claim, correction, missing source, and media licence;
- PR checklist requiring evidence review.

Credit **Kunal** in README, site footer, metadata, and citation file.

## 10. Research output standard

For every report produce:
- a human-readable report;
- machine-readable source data;
- transcript where legally allowed;
- evidence table;
- uncertainty notes;
- a one-paragraph opposition steelman;
- a one-paragraph supporter steelman;
- an editor conclusion that does not instruct readers how to vote.

Never invent a source or quote. If browsing fails, leave an explicit research task and keep the claim unverified.

## 11. Build sequence

1. Audit current code.
2. Create content schemas and validators.
3. Expand routing and components.
4. Build source/claim registers.
5. Research and complete the CJP–NEET timeline first.
6. Complete the Sonam quote report.
7. Authenticate the Muslim-related viral statements.
8. Complete Article 370 attribution report.
9. Complete balanced RSS report.
10. Add tests, metadata, policies, and CI.
11. Run `npm install`, lint, tests, and production build.
12. Fix all errors.
13. Commit in small, descriptive commits.
14. Push to `main` only after checks pass, or open a PR if repository rules require it.

## 12. Acceptance criteria

The task is complete only when:
- no unsupported factual assertion appears on the site;
- every report has visible sources and access dates;
- viral claims without originals remain Unverified;
- CJP official positions are separated from attendee/guest statements;
- the Sonam quote includes full political context;
- RSS service claims and criticism both appear with source-quality notes;
- no page attacks a religion/community;
- all images have lawful source and attribution;
- production build succeeds;
- repository credits Kunal;
- site looks original, premium, and publication-ready.
