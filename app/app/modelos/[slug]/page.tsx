import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { offers } from "../../../data/offers";
import { verifiedNotebooks } from "../../../data/verified-notebooks";
import ComputerSpecs from "../../computer-specs";
import { OfferPrice, StoreLink } from "../../offer-price";
import SiteHeader from "../../site-header";
import styles from "../../showcase.module.css";

export const dynamicParams = false;

const models = new Map(verifiedNotebooks.map((offer) => [offer.configuration.slug, offer]));

export function generateStaticParams() {
  return Array.from(models.keys(), (slug) => ({ slug }));
}

type ModelPageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: ModelPageProps): Promise<Metadata> {
  const { slug } = await params;
  const model = models.get(slug);
  if (!model) notFound();
  return {
    title: `${model.name} | ExploraPromo`,
    description: model.description,
  };
}

export default async function ModelPage({ params }: ModelPageProps) {
  const { slug } = await params;
  const model = models.get(slug);
  if (!model) notFound();
  const listings = offers.filter((offer) => offer.configuration?.slug === slug);

  return (
    <>
      <SiteHeader />
      <main className={`feed-width ${styles.modelMain}`}>
        <Link className={styles.textLink} href="/">← Voltar às ofertas</Link>
        <div className={styles.modelOverview}>
          <div className={styles.modelImage}>
            <Image src={model.imageUrl} alt={model.imageAlt} fill unoptimized />
          </div>
          <div>
            <h1>{model.name}</h1>
            <p>{model.description}</p>
            <section aria-labelledby="specifications-title">
              <h2 id="specifications-title">Ficha técnica</h2>
              <ComputerSpecs fields={model.configuration.fields} />
            </section>
          </div>
        </div>
        <section className={styles.modelOffers} aria-labelledby="offers-title">
          <h2 id="offers-title">Ofertas desta configuração</h2>
          {listings.length ? (
            <ul className={styles.listings} role="list">
              {listings.map((offer) => (
                <li key={offer.id}>
                  <h3>{offer.store}</h3>
                  <OfferPrice offer={offer} />
                  <StoreLink offer={offer} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="empty-state">Nenhuma oferta disponível para esta configuração no catálogo.</p>
          )}
        </section>
      </main>
    </>
  );
}
