import Link from "next/link";
import PcBuilder from "../pc-builder";

export const metadata = { title: "Meu PC | ExploraPromo", description: "Monte sua configuração de PC com o catálogo demonstrativo do ExploraPromo." };

export default function MeuPcPage() {
  return <><header className="site-header"><div className="feed-width header-content"><Link className="brand" href="/"><span className="brand-mark">⌁</span>Explora<span>Promo</span></Link><nav className="header-nav" aria-label="Navegação principal"><Link href="/explorar">Explorar promos</Link><Link href="/encontrar-pc">Encontrar PC</Link><Link href="/meu-pc" aria-current="page">Meu PC</Link><Link href="/explorar#alerts">Alertas</Link></nav></div></header><main className="feed-width"><PcBuilder /></main></>;
}
