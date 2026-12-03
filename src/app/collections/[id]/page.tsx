import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCollection, getCollections } from "@/lib/catalogue";
import { CollectionView } from "./CollectionView";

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
  return <CollectionView collection={collection} />;
}
