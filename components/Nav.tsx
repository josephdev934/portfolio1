import Link from "next/link";

const links: [string, string][] = [
  ["Home", "/"],
  ["About", "/#about"],
  ["Projects", "/#projects"],
  ["Services", "/#services"],
  ["Blog", "/blog"],
  ["Contact", "#contact"],
];

export default function Nav() {
  return (
    <nav>
      <Link className="logo" href="/">JA<b>.</b></Link>
      <div>
        {links.map(([label, href]) => (
          <Link key={label} href={href}>{label}</Link>
        ))}
      </div>
    </nav>
  );
}
