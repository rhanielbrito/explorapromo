import Link from "next/link";

const destinations = [
  { href: "/", label: "Ofertas" },
  { href: "/encontrar-pc", label: "Encontrar PC" },
  { href: "/explorar", label: "Explorar catálogo" },
  { href: "/favoritos", label: "Favoritos" },
] as const;

export default function SiteHeader({ current }: { current?: (typeof destinations)[number]["href"] }) {
  return (
    <header className="site-header">
      <div className="feed-width header-content">
        <Link className="brand" href="/">
          <span className="brand-mark" aria-hidden="true">⌁</span>
          Explora<span>Promo</span>
        </Link>
        <nav className="header-nav" aria-label="Navegação principal">
          {destinations.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={href === current ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
