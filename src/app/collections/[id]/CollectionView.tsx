/* The body of a collection page. Used by:
   • /collections/<id>/        every collection
   • /collections/<id>/<sub>/  a subcollection, e.g. Mini Blooms in Blooming Bouquets */
import { settings } from "@content/site-settings";
import { ArtworkGallery, type GalleryItem } from "@/components/ArtworkGallery";
import { CategoryGrid } from "@/components/CategoryCard";
import { CollectionSwitcher } from "@/components/CollectionSwitcher";
import { CollectorsCircle } from "@/components/CollectorsCircle";
import { Icon } from "@/components/Icon";
import { Mandala } from "@/components/Mandala";
import { PieceRedirect } from "@/components/PieceRedirect";
import { SectionHeading } from "@/components/SectionHeading";
import { SubcollectionPicker } from "@/components/SubcollectionPicker";
import { getCollectionLinks, getCollections } from "@/lib/catalogue";
import { emailAddress, whatsappDirectLink, emailLink, linkProps, message, whatsappLink, whatsappNumber } from "@/lib/contact";
import type { ResolvedCollection, ResolvedSubcollection } from "@/lib/types";
import styles from "./collection.module.css";

type Props = { collection: ResolvedCollection; sub?: ResolvedSubcollection };

export function CollectionView({ collection, sub }: Props) {
  const cp = settings.collectionPage;
  const subject = `${collection.name} — ${settings.messages.emailSubject}`;
  const ask = message("collection", { collection: collection.name });
  const askWhatsapp = whatsappLink(ask);
  const askEmail = emailLink(subject, ask);

  // A split collection (e.g. Blooming Bouquets) shows only the subcollection
  // cards on its main page; each subcollection page shows only its own pieces.
  const split = collection.subcollections.length > 0;
  const showGallery = !split || Boolean(sub);
  const artworks = sub ? sub.artworks : collection.artworks;
  const n = artworks.length;

  const items: GalleryItem[] = artworks.map((a) => {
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
      {/* The page starts straight with the collection buttons and the photos.
          The collection name stays as a hidden title, for Google and screen readers. */}
      <h1 className="visually-hidden">{sub ? `${sub.name} — ${collection.name}` : collection.name}</h1>

      <div className={`container ${styles.top}`}>
        <CollectionSwitcher collections={getCollectionLinks()} activeId={collection.id} />
      </div>

      {split && (
        <div className={`container ${styles.subs}`}>
          <SubcollectionPicker label={collection.name} subcollections={collection.subcollections} activeId={sub?.id} />
          {!sub && <PieceRedirect links={Object.fromEntries(collection.artworks.map((a) => [a.slug, a.href]))} />}
        </div>
      )}

      {showGallery && (
        <section className={`container ${styles.artworks}`} aria-label={sub ? sub.name : collection.name}>
          {n > 0 ? (
            <ArtworkGallery
              collectionName={sub ? sub.name : collection.name}
              items={items}
              labels={{ enquire: cp.enquireButton, email: cp.askEmail, makingTime: cp.makingTimeLabel, addToCart: settings.cart.addButton, inCart: settings.cart.inCartButton }}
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
      )}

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
