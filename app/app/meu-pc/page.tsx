import Link from "next/link";
import SiteHeader from "../site-header";

export const metadata = {
  title: "Encontrar notebook | ExploraPromo",
  robots: { index: false },
};

export default function MeuPcPage() {
  return (
    <>
      <SiteHeader />
      <main className="feed-width intro">
        <h1>Encontre seu notebook</h1>
        <p>Filtre ofertas de notebooks por finalidade e orçamento.</p>
        <p><Link className="underline underline-offset-4" href="/encontrar-pc">Ir para Encontrar notebook</Link></p>
      </main>
    </>
  );
}
