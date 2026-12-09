import Link from "next/link";
import FavoritesView from "../favorites-view";

export const metadata = { title: "Favoritos | ExploraPromo", description: "Ofertas favoritas salvas localmente no ExploraPromo." };

export default function FavoritosPage() {
  return <><header className="site-header"><div className="feed-width header-content"><Link className="brand" href="/"><span className="brand-mark">⌁</span>Explora<span>Promo</span></Link><nav className="header-nav" aria-label="Navegação principal"><Link href="/explorar">Explorar promos</Link><Link href="/">Encontrar PC</Link><Link href="/favoritos" aria-current="page">Favoritos</Link></nav></div></header><main className="feed-width"><div className="intro"><p className="eyebrow"><span /> YOUR SAVED OFFERS</p><h1>Favoritos</h1><p>Salvos neste navegador, sem cadastro.</p></div><FavoritesView /></main></>;
}
