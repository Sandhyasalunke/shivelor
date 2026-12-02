import Link from "next/link";
import { settings } from "@content/site-settings";
import { CategoryGrid } from "@/components/CategoryCard";
import { getCollections } from "@/lib/catalogue";

export default function NotFound() {
  const t = settings.notFound;
  return (
    <>
      <section className="page-head container">
        <p className="eyebrow eyebrow--center">404</p>
        <h1>{t.title}</h1>
        <p className="page-desc">{t.text}</p>
        <div className="page-actions">
          <Link className="btn btn-primary" href="/">
            {t.button}
          </Link>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <CategoryGrid collections={getCollections()} />
        </div>
      </section>
    </>
  );
}
