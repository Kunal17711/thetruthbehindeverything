import Link from "next/link";

export function Header() {
  return (
    <header className="siteHeader">
      <div className="shell navWrap">
        <Link className="brand" href="/">
          <span className="brandMark" aria-hidden="true">T</span>
          <span>
            <strong>The Truth Behind Everything</strong>
            <small>Evidence before outrage</small>
          </span>
        </Link>
        <nav aria-label="Primary navigation">
          <Link href="/#reports">Reports</Link>
          <Link href="/methodology">Methodology</Link>
          <a href="https://github.com/Kunal17711/thetruthbehindeverything">
            Open source
          </a>
        </nav>
      </div>
    </header>
  );
}
