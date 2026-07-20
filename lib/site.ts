export const siteConfig = {
  name: "The Truth Behind Everything",
  shortName: "TTBE",
  description:
    "Evidence-based political fact-checking and public-interest investigations in India, with transparent sources and visible uncertainty.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://kunal17711.github.io/thetruthbehindeverything",
  locale: "en_IN",
  creator: {
    name: "Kunal Builds",
    url: "/authors/kunal-builds",
    instagram: "https://www.instagram.com/iiblamekunal/",
    github: "https://github.com/Kunal17711/thetruthbehindeverything"
  }
} as const;

export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.url).toString();
}
