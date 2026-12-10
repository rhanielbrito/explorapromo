import Link from "next/link";
import ComputerFeed from "../computer-feed";
import SiteHeader from "../site-header";
import styles from "./finder.module.css";

export const metadata = { title: "Encontrar notebook | ExploraPromo", description: "Encontre notebooks por finalidade e orçamento." };

export default function EncontrarPcPage() {
  return <>
    <SiteHeader current="/encontrar-pc" />
    <main className={`feed-width ${styles.finder}`}>
      <div className={styles.finderHeader}>
        <h1>Qual notebook você precisa?</h1>
        <p>Filtre notebooks para estudo, trabalho ou jogos pelo seu orçamento.</p>
        <Link className={styles.favoriteLink} href="/favoritos"><span className={styles.favoriteIcon} aria-hidden="true">♡</span>Favoritos</Link>
      </div>
      <ComputerFeed />
    </main>
  </>;
}
