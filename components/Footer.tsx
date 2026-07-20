import Link from "next/link";

export function Footer() {
  return (
    <footer className="siteFooter">
      <div className="shell footerGrid">
        <div className="footerStatement"><strong>The Truth Behind Everything</strong><p>An independent, open-source evidence and public-interest research platform.</p><p>Created and maintained by <Link href="/authors/kunal-builds">Kunal Builds</Link>.</p><a className="socialLink" href="https://www.instagram.com/iiblamekunal/" rel="me noreferrer" aria-label="Follow Kunal Builds on Instagram">Instagram @iiblamekunal ↗</a></div>
        <div className="footerLinks" aria-label="Footer navigation">
          <Link href="/investigations">Investigations</Link><Link href="/topics">Topics</Link><Link href="/sources">Sources</Link><Link href="/methodology">Methodology</Link><Link href="/corrections">Corrections</Link><Link href="/editorial-policy">Editorial policy</Link><Link href="/contribute">Contribute</Link><Link href="/authors/kunal-builds">About Kunal Builds</Link><a href="https://github.com/Kunal17711/thetruthbehindeverything">GitHub</a><a href="https://www.instagram.com/iiblamekunal/" rel="me noreferrer">Instagram</a>
        </div>
      </div>
      <div className="shell footerBottom"><span>© {new Date().getFullYear()} Kunal Builds. Code: MIT; editorial content and media retain their stated licences.</span><span>Claims are assessed, not communities. <Link href="/corrections">Request a correction</Link>.</span></div>
    </footer>
  );
}
