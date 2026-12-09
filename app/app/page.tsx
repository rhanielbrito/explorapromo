import Link from "next/link";
import ComputerFeed from "./computer-feed";
import styles from "./encontrar-pc/finder.module.css";

export const metadata = {
  title: "Encontrar PC | ExploraPromo",
  description: "Encontre notebooks e desktops demonstrativos por finalidade e orçamento.",
};

export default function Home() {
  return <>
    <header className="site-header"><div className="feed-width header-content"><Link className="brand" href="/"><span className="brand-mark">⌁</span>Explora<span>Promo</span></Link><nav className="header-nav" aria-label="Navegação principal"><Link href="/explorar">Explorar promos</Link><Link href="/" aria-current="page">Encontrar PC</Link><Link href="/favoritos">Favoritos</Link></nav></div></header>
    <main className={`feed-width ${styles.finder}`}>
      <div className={styles.finderHeader}>
        <span className={styles.finderKicker}>GUIA RÁPIDO · DEMO</span>
        <h1>Qual tipo de PC você precisa?</h1>
        <p>Escolha o formato, a finalidade e o preço máximo para encontrar opções demonstrativas.</p>
        <Link className={styles.favoriteLink} href="/favoritos"><span className={styles.favoriteIcon} aria-hidden="true">♡</span>Favoritos</Link>
      </div>
      <ComputerFeed />
    </main>
  </>;
}
