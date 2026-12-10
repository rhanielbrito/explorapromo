import Link from "next/link";
import ComputerFeed from "../computer-feed";
import SiteHeader from "../site-header";
import styles from "./finder.module.css";

export const metadata = { title: "Encontrar PC | ExploraPromo", description: "Encontre notebooks anunciados e computadores demonstrativos por finalidade e orçamento." };

export default function EncontrarPcPage() {
  return <>
    <SiteHeader current="/encontrar-pc" />
    <main className={`feed-width ${styles.finder}`}>
      <div className={styles.finderHeader}>
        <h1>Qual tipo de PC você precisa?</h1>
        <p>Escolha o formato, a finalidade e o preço máximo para encontrar notebooks anunciados e opções demonstrativas.</p>
        <Link className={styles.favoriteLink} href="/favoritos"><span className={styles.favoriteIcon} aria-hidden="true">♡</span>Favoritos</Link>
      </div>
      <ComputerFeed />
    </main>
  </>;
}
