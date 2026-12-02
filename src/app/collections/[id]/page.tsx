import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { settings } from "@content/site-settings";
import { ArtworkGallery, type GalleryItem } from "@/components/ArtworkGallery";
import { CategoryGrid } from "@/components/CategoryCard";
import { CollectionSwitcher } from "@/components/CollectionSwitcher";
import { CollectorsCircle } from "@/components/CollectorsCircle";
import { Icon } from "@/components/Icon";
import { Mandala } from "@/components/Mandala";
import { SectionHeading } from "@/components/SectionHeading";
import { getCollection, getCollectionLinks, getCollections } from "@/lib/catalogue";
import { emailAddress, whatsappDirectLink, emailLink, linkProps, message, whatsappLink, whatsappNumber } from "@/lib/contact";
import styles from "./collection.module.css";

type Params = { params: Promise<{ id: string }> };

// One static page per collection, created when the site is built
export function generateStaticParams() {
  return getCollections().map((c) => ({ id: c.id }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const collection = getCollection((await params).id);
  if (!collection) return {};
  return {
    title: collection.name,
    description: collection.description || undefined,
    openGraph: { title: collection.name, description: collection.description || undefined },
  };
}

export default async function CollectionPage({ params }: Params) {
  const collection = getCollection((await params).id);
  if (!collection) notFound();

  const cp = settings.collectionPage;
  const subject = `${collection.name} — ${settings.messages.emailSubject}`;
  const ask = message("collection", { collection: collection.name });
  const askWhatsapp = whatsappLink(ask);
  const askEmail = emailLink(subject, ask);
  const n = collection.artworks.length;

  const items: GalleryItem[] = collection.artworks.map((a) => {
    const text = message("artwork", { artwork: a.title, collection: collection.name });
    return { ...a, whatsapp: whatsappLink(text), email: emailLink(`${a.title} — ${settings.messages.emailSubject}`, text) };
  });

  // up to 4 other collections, starting with the next one
  const all = getCollections();
  const at = all.findIndex((c) => c.id === collection.id);
  const others = [...all.slice(at + 1), ...all.slice(0, at)].slice(0, 4);

  const contactButtons = (
    <div className="page-actions">
      <a className="btn btn-primary" {...linkProps(askWhatsapp)}>
        <Icon name="whatsapp" /> {cp.askWhatsapp}
      </a>
      <a className="btn btn-outline" {...linkProps(askEmail)}>
        <Icon name="mail" /> {cp.askEmail}
      </a>
    </div>
  );

  return (
    <>
      <section className="page-head container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">{cp.breadcrumbHome}</Link>
          <span aria-hidden="true">/</span>
          <Link href="/#collections">{cp.breadcrumbCollections}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{collection.name}</span>
        </nav>
        {collection.tag && <p className="eyebrow eyebrow--center">{collection.tag}</p>}
        <h1>{collection.name}</h1>
        {n > 0 && (
          <p className="section-sub">
            {n} {n === 1 ? cp.pieceSingular : cp.piecePlural}
          </p>
        )}
        {collection.description && <p className="page-desc">{collection.description}</p>}
        {n > 0 && contactButtons}
      </section>

      <div className="container">
        <CollectionSwitcher collections={getCollectionLinks()} activeId={collection.id} />
      </div>

      <section className={`container ${styles.artworks}`} aria-label={collection.name}>
        {n > 0 ? (
          <ArtworkGallery
            collectionName={collection.name}
            items={items}
            labels={{ enquire: cp.enquireButton, email: cp.askEmail }}
          />
        ) : collection.comingSoon ? (
          <div className={styles.narrow}>
            <CollectorsCircle text={settings.home.collectorsCircle} email={emailAddress()} whatsappNumber={whatsappNumber()} whatsappDirect={whatsappDirectLink()} />
          </div>
        ) : (
          <div className={styles.empty}>
            <Mandala className={styles.emptyArt} />
            <h2>{cp.emptyTitle}</h2>
            <p>{cp.emptyText}</p>
            {contactButtons}
          </div>
        )}
      </section>

      {others.length > 0 && (
        <section className="section">
          <div className="container">
            <SectionHeading title={cp.otherCollectionsTitle} />
            <CategoryGrid collections={others} />
          </div>
        </section>
      )}
    </>
  );
}
