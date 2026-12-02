import { settings } from "@content/site-settings";
import { CategoryGrid } from "@/components/CategoryCard";
import { CollectorsCircle } from "@/components/CollectorsCircle";
import { Hero } from "@/components/home/Hero";
import { Philosophy } from "@/components/home/Philosophy";
import { Trending } from "@/components/home/Trending";
import { SectionHeading } from "@/components/SectionHeading";
import { getCollections } from "@/lib/catalogue";
import { emailAddress, whatsappDirectLink, whatsappNumber } from "@/lib/contact";

export default function HomePage() {
  const c = settings.home.collections;
  return (
    <>
      <Hero />

      <section className="section" id="collections">
        <div className="container">
          <SectionHeading eyebrow={c.eyebrow} title={c.title} subtitle={c.subtitle} />
          <CategoryGrid collections={getCollections()} />
        </div>
      </section>

      <Trending />

      <Philosophy />

      <section className="section" id="collectors-circle">
        <div className="container">
          <CollectorsCircle text={settings.home.collectorsCircle} email={emailAddress()} whatsappNumber={whatsappNumber()} whatsappDirect={whatsappDirectLink()} />
        </div>
      </section>
    </>
  );
}
