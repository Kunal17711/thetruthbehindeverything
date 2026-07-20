export type ReportStatus =
  | "verified"
  | "misleading"
  | "context-needed"
  | "unverified"
  | "mixed";

export type Source = {
  title: string;
  publisher: string;
  url: string;
  type: "primary" | "wire" | "news" | "fact-check" | "official";
  note: string;
};

export type ReportSection = {
  heading: string;
  paragraphs: string[];
};

export type ReportImage = {
  src: string;
  alt: string;
  caption: string;
  credit: string;
  sourceUrl: string;
  licence: string;
  licenceUrl: string;
  position?: string;
};

export type Report = {
  slug: string;
  title: string;
  summary: string;
  status: ReportStatus;
  confidence: "High" | "Medium" | "Low";
  lastReviewed: string;
  tags: string[];
  claim: string;
  finding: string;
  whyItMatters: string;
  image: ReportImage;
  sections: ReportSection[];
  sources: Source[];
};

export const reportTopics: Record<string, { slug: string; label: string; description: string }> = {
  "cjp-neet-protest-core-claims": {
    slug: "cjp",
    label: "CJP & NEET",
    description: "Origins, exam-accountability demands, protest evolution, and attribution boundaries."
  },
  "article-370-at-cjp-stage": {
    slug: "article-370",
    label: "Article 370",
    description: "Legal background and the difference between an event-stage statement and an official demand."
  },
  "sonam-wangchuk-ram-sita-analogy": {
    slug: "sonam-wangchuk",
    label: "Sonam Wangchuk",
    description: "The authentic wording, its Ladakh referent, and competing interpretations."
  },
  "muslim-jail-statement": {
    slug: "cjp",
    label: "Sensitive claims",
    description: "A primary-source-first protocol for religion-related viral statements."
  },
  "rss-contributions-and-controversies": {
    slug: "rss",
    label: "RSS",
    description: "Documented activity, institutional influence, criticism, and unresolved historical claims."
  }
};

export function getReportMetrics(report: Report) {
  const words = [
    report.summary,
    report.claim,
    report.finding,
    report.whyItMatters,
    ...report.sections.flatMap((section) => section.paragraphs)
  ].join(" ").split(/\s+/).length;

  return {
    sourceCount: report.sources.length,
    primaryCount: report.sources.filter((source) =>
      ["primary", "official"].includes(source.type)
    ).length,
    readingMinutes: Math.max(3, Math.ceil(words / 210)),
    sectionCount: report.sections.length
  };
}

export function getSiteMetrics() {
  const sources = reports.flatMap((report) => report.sources);
  return {
    investigations: reports.length,
    claims: reports.length,
    primarySources: sources.filter((source) =>
      ["primary", "official"].includes(source.type)
    ).length,
    independentSources: sources.filter((source) =>
      !["primary", "official"].includes(source.type)
    ).length,
    verified: reports.filter((report) => report.status === "verified").length,
    unverified: reports.filter((report) => report.status === "unverified").length,
    corrections: 0,
    lastUpdated: reports[0]?.lastReviewed ?? "Not available"
  };
}

export const reports: Report[] = [
  {
    slug: "cjp-neet-protest-core-claims",
    title: "What the CJP–NEET protest is actually about",
    summary:
      "The movement’s core documented focus is exam accountability, education reform, and youth grievances. Political demands have broadened over time.",
    status: "verified",
    confidence: "High",
    lastReviewed: "20 July 2026",
    tags: ["CJP", "NEET", "education", "protest"],
    claim:
      "The Cockroach Janta Party movement began and grew primarily around failures in education, employment, and alleged examination irregularities.",
    finding:
      "Supported by multiple independent reports. Later speeches and allied participants introduced additional political themes, which must be attributed separately.",
    whyItMatters:
      "A protest can contain several speakers and slogans without every statement becoming the organiser’s official position.",
    image: {
      src: "/media/licensed/jantar-mantar-protest-abishek.jpg",
      alt: "A crowd gathered at Jantar Mantar in Delhi during a 2017 protest",
      caption:
        "Archive photograph of a 2017 Jallikattu protest at Jantar Mantar. It shows the venue only and does not depict CJP or a NEET protest.",
      credit: "Abishek",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:The_excited_crowd_in_Jantar_Mantar.jpg",
      licence: "CC BY-SA 4.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
    },
    sections: [
      {
        heading: "What is firmly established",
        paragraphs: [
          "Independent wire and national reporting consistently identify exam-related accountability, education-system failures, and youth unemployment as the movement’s central organising themes.",
          "The movement later escalated demands against senior government figures. This development should be shown as a timeline, not retroactively presented as the original purpose."
        ]
      },
      {
        heading: "What still requires verification",
        paragraphs: [
          "Every viral placard, stage speech, or social-media clip must be matched to a full original recording, speaker identity, date, venue, and an official organiser response before it is described as a CJP position."
        ]
      }
    ],
    sources: [
      {
        title: "India's 'Cockroach' group goes viral, spotlights Gen Z worries",
        publisher: "Reuters",
        url: "https://www.reuters.com/world/india/indias-cockroach-group-goes-viral-spotlights-gen-z-worries-2026-05-21/",
        type: "wire",
        note: "Movement origin, leadership, and initial youth-focused issues."
      },
      {
        title: "Police in India clash with youth-led Cockroach party supporters near Parliament",
        publisher: "Associated Press",
        url: "https://apnews.com/article/cbeb4773e89d67250f0bcad1670fcd38",
        type: "wire",
        note: "Later protest demands and events."
      },
      {
        title: "If Modi doesn’t sack Dharmendra Pradhan, he is responsible too",
        publisher: "The Indian Express",
        url: "https://indianexpress.com/article/india/cockroach-janta-party-abhijeet-dipke-pm-modi-resignation-sonam-wangchuk-jantar-mantar-10792826/",
        type: "news",
        note: "Documents the broadening of demands."
      }
    ]
  },
  {
    slug: "article-370-at-cjp-stage",
    title: "Did CJP officially demand restoration of Article 370?",
    summary:
      "A statement made at or around a protest does not automatically prove an official organisational demand. Attribution is still the key question.",
    status: "context-needed",
    confidence: "Medium",
    lastReviewed: "20 July 2026",
    tags: ["CJP", "Article 370", "attribution"],
    claim:
      "CJP itself officially added restoration of Article 370 to its protest charter.",
    finding:
      "Not established by the strongest sources currently collected. Reports and clips may show individual speakers or allied political actors raising the issue; the official CJP charter and organiser response must be checked.",
    whyItMatters:
      "Conflating a guest speaker’s position with an organisation’s formal demand is a common source of political misinformation.",
    image: {
      src: "/media/licensed/supreme-court-pinakpani.jpg",
      alt: "The Supreme Court of India building in New Delhi",
      caption:
        "The Supreme Court of India, whose December 2023 judgment is part of the legal background to Article 370 claims.",
      credit: "Pinakpani",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Building_of_The_Supreme_Court_of_India.jpg",
      licence: "CC BY-SA 4.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
    },
    sections: [
      {
        heading: "Required evidence",
        paragraphs: [
          "A formal manifesto, signed press release, verified social post, complete stage video, or on-record statement by an authorised CJP spokesperson.",
          "The page should display the difference between 'said at an event', 'endorsed by organisers', and 'adopted as an official demand'."
        ]
      },
      {
        heading: "Legal background",
        paragraphs: [
          "The Supreme Court of India delivered its Article 370 judgment on 11 December 2023. Any report on restoration demands should link the judgment and clearly separate legal status from political advocacy."
        ]
      }
    ],
    sources: [
      {
        title: "In Re: Article 370 of the Constitution",
        publisher: "Supreme Court of India",
        url: "https://www.sci.gov.in/argument-transcripts-2/",
        type: "official",
        note: "Official court materials and argument transcripts."
      },
      {
        title: "Why Mehbooba’s party declined Omar’s Jantar Mantar invite",
        publisher: "The Indian Express",
        url: "https://indianexpress.com/article/india/mehbooba-mufti-pdp-rejects-omar-abdullah-jantar-mantar-protest-statehood-10792321/",
        type: "news",
        note: "Shows Article 370 demands by identifiable J&K political actors; not proof of a CJP charter."
      }
    ]
  },
  {
    slug: "sonam-wangchuk-ram-sita-analogy",
    title: "Sonam Wangchuk’s Ram–Sita remark: quote and context",
    summary:
      "The remark is authentic, but it was used as a political analogy about Ladakh and the Union government—not as a literal account of Ram and Sita.",
    status: "context-needed",
    confidence: "High",
    lastReviewed: "20 July 2026",
    tags: ["Sonam Wangchuk", "Ladakh", "viral video"],
    claim:
      "Sonam Wangchuk insulted Lord Ram by saying Sita was rescued and then left for sale in a market.",
    finding:
      "The words were spoken, but fact-check reporting identifies the target of the analogy as the Union government’s policy toward Ladakh. Publishing only the clipped line removes material context.",
    whyItMatters:
      "Authentic media can still mislead when the subject, comparison, or surrounding explanation is omitted.",
    image: {
      src: "/media/licensed/sonam-wangchuk-2017.jpg",
      alt: "Sonam Wangchuk speaking at an event in 2017",
      caption: "Sonam Wangchuk in 2017. This portrait predates the remark examined here.",
      credit: "Sonam Wangchuk",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Sonam_Wangchuk01.jpg",
      licence: "CC BY 2.0",
      licenceUrl: "https://creativecommons.org/licenses/by/2.0/",
      position: "50% 25%"
    },
    sections: [
      {
        heading: "What the full context changes",
        paragraphs: [
          "The analogy compared the government to Ram and Ladakh to Sita, arguing that Ladakh was brought into a safer constitutional position but then left exposed to commercial exploitation.",
          "Readers may still criticise the analogy as offensive or inappropriate. That opinion should be separated from the factual question of what he was referring to."
        ]
      }
    ],
    sources: [
      {
        title: "Fact check on Sonam Wangchuk's Lord Ram video",
        publisher: "Newschecker",
        url: "https://newschecker.in/hi/fact-check-hi/sonam-wangchuk-lord-ram-video",
        type: "fact-check",
        note: "Authenticity and missing context."
      }
    ]
  },
  {
    slug: "muslim-jail-statement",
    title: "The viral 'If I were Muslim, I would be in jail' statement",
    summary:
      "The statement is widely discussed, but the report must not be finalised until the complete original clip or post is archived and authenticated.",
    status: "unverified",
    confidence: "Low",
    lastReviewed: "20 July 2026",
    tags: ["CJP", "viral claim", "religion"],
    claim:
      "A CJP leader made a categorical statement that Muslims are jailed merely because of their religion.",
    finding:
      "Secondary reactions exist, but this starter repository does not yet contain a complete primary source with date, full sentence, surrounding questions, and speaker confirmation.",
    whyItMatters:
      "Religion-related claims are especially vulnerable to clipped-video framing and can inflame communal hostility.",
    image: {
      src: "/media/licensed/microphone-freestocks.jpg",
      alt: "A microphone against a softly blurred background",
      caption:
        "Illustrative photograph. No authenticated original recording is currently available in this evidence file.",
      credit: "freestocks.org",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Microphone_1.jpg",
      licence: "CC0 1.0",
      licenceUrl: "https://creativecommons.org/publicdomain/zero/1.0/"
    },
    sections: [
      {
        heading: "Publication gate",
        paragraphs: [
          "Do not label the statement true, false, anti-Hindu, pro-Muslim, or propaganda until the original media is preserved.",
          "After authentication, analyse whether the speaker made a universal factual claim, a rhetorical comparison, or a claim about selective enforcement in a specific case."
        ]
      }
    ],
    sources: [
      {
        title: "Public reaction by Tehseen Poonawalla",
        publisher: "X",
        url: "https://x.com/tehseenp/status/2071879642940899533",
        type: "primary",
        note: "A reaction is evidence that a controversy occurred, not proof of the full original wording."
      }
    ]
  },
  {
    slug: "rss-contributions-and-controversies",
    title: "RSS in India: documented service, political influence, and criticism",
    summary:
      "A serious account must include independently supported relief and organisational work as well as bans, ideological criticism, and political influence.",
    status: "mixed",
    confidence: "Medium",
    lastReviewed: "20 July 2026",
    tags: ["RSS", "history", "public service", "politics"],
    claim:
      "The RSS has either done nothing for India or has an entirely unblemished public record.",
    finding:
      "Both absolute claims are unsustainable. There is documentation of relief, volunteer, educational, and anti-Emergency activity, alongside a history of government bans, strong political influence, and serious criticism concerning Hindutva and minorities.",
    whyItMatters:
      "An evidence project loses credibility if it acts as publicity for one side or erases documented work because of ideological disagreement.",
    image: {
      src: "/media/licensed/rss-swayamsevak-tall-kanna.jpg",
      alt: "An RSS swayamsevak standing outdoors in Kashmir",
      caption: "An RSS swayamsevak photographed in Kashmir.",
      credit: "tall.kanna",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:A_RSS_swayamsevak.jpg",
      licence: "CC BY-SA 3.0",
      licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      position: "50% 18%"
    },
    sections: [
      {
        heading: "How this report must be built",
        paragraphs: [
          "For every service claim, distinguish RSS self-reporting from independent confirmation and provide dates, places, numbers, and methodology.",
          "For every criticism, identify whether it is a court finding, government action, academic interpretation, political allegation, or journalistic assessment."
        ]
      },
      {
        heading: "No collective guilt",
        paragraphs: [
          "Criticism should address organisations, office-holders, policies, and documented conduct—not Hindus, Muslims, or any community as a whole."
        ]
      }
    ],
    sources: [
      {
        title: "RSS timeline",
        publisher: "Rashtriya Swayamsevak Sangh",
        url: "https://www.rss.org/Timeline.html",
        type: "official",
        note: "Primary organisational claims that require independent corroboration."
      },
      {
        title: "Short history of the bans imposed on RSS since 1947",
        publisher: "The Indian Express",
        url: "https://indianexpress.com/article/explained/explained-politics/short-history-of-the-bans-imposed-on-rss-since-1947-8181011/",
        type: "news",
        note: "Historical context for government bans."
      },
      {
        title: "Inside India's powerful Hindu-nationalist movement",
        publisher: "Financial Times",
        url: "https://www.ft.com/content/da3bcde0-635f-4c33-b206-e6a496acae5d",
        type: "news",
        note: "Independent reporting on reach, ideology, influence, service, and criticism."
      }
    ]
  }
];

export function getReport(slug: string) {
  return reports.find((report) => report.slug === slug);
}
