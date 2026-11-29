import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";

const Icon = ({ children }: { children: ReactNode }) => (
  <svg
    className="nav-icon"
    viewBox="0 0 24 24"
    width="18"
    height="18"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    {children}
  </svg>
);

const briefcase = (
  <Icon>
    <rect x="2" y="7" width="20" height="14" rx="2" />
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  </Icon>
);

const code = (
  <Icon>
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </Icon>
);

const book = (
  <Icon>
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
  </Icon>
);

const links = [
  { href: "/#experience", label: "Experience", icon: briefcase },
  { href: "/#projects", label: "Projects", icon: code },
  { href: "/case-studies", label: "Case studies", icon: book },
];

const SiteNav = () => {
  const { asPath } = useRouter();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [asPath]);

  return (
    <header className="site-nav">
      <nav className="nav-inner" aria-label="Main">
        <Link href="/">
          <a className="nav-brand" onClick={() => setOpen(false)}>
            Darshan Ponikar
          </a>
        </Link>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="nav-links"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <svg
            className={open ? "burger is-open" : "burger"}
            viewBox="0 0 24 24"
            width="22"
            height="22"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            aria-hidden="true"
            focusable="false"
          >
            <line className="b1" x1="4" y1="6" x2="20" y2="6" />
            <line className="b2" x1="4" y1="12" x2="20" y2="12" />
            <line className="b3" x1="4" y1="18" x2="20" y2="18" />
          </svg>
        </button>
        <ul id="nav-links" className={open ? "nav-links open" : "nav-links"}>
          {links.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>
                <a
                  aria-current={asPath.startsWith("/case-studies") && item.href === "/case-studies" ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </a>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default SiteNav;
