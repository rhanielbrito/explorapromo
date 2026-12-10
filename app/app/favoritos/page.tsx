import SiteHeader from "../site-header";
import FavoritesView from "../favorites-view";

export const metadata = { title: "Favoritos | ExploraPromo", description: "Ofertas favoritas salvas localmente no ExploraPromo." };

export default function FavoritosPage() {
  return <><SiteHeader current="/favoritos" /><main className="feed-width"><div className="intro"><p className="eyebrow"><span /> YOUR SAVED OFFERS</p><h1>Favoritos</h1><p>Salvos neste navegador, sem cadastro.</p></div><FavoritesView /></main></>;
}
