import Link from "next/link";

export function Header() {
  return (
    <header className="siteHeader">
      <a className="skipLink" href="#main-content">Skip to content</a>
      <div className="shell navWrap">
        <Link className="brand" href="/">
          <span className="brandMark" aria-hidden="true">T</span>
          <span>
            <strong>The Truth Behind Everything</strong>
            <small>Evidence before outrage.</small>
          </span>
        </Link>
        <nav aria-label="Primary navigation">
          <Link href="/investigations">Investigations</Link>
          <Link href="/topics">Topics</Link>
          <Link href="/sources">Sources</Link>
          <Link href="/methodology">Methodology</Link>
          <Link className="searchNav" href="/search">Search</Link>
        </nav>
      </div>
    </header>
  );
}
