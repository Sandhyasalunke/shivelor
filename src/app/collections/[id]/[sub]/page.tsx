import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCollection, getCollections } from "@/lib/catalogue";
import { CollectionView } from "../CollectionView";

type Params = { params: Promise<{ id: string; sub: string }> };

// One static page per subcollection, e.g. /collections/blooming-bouquets/mini-blooms/
export function generateStaticParams() {
  return getCollections().flatMap((c) => c.subcollections.map((s) => ({ id: c.id, sub: s.id })));
}
export const dynamicParams = false;

async function find(params: Params["params"]) {
  const { id, sub } = await params;
  const collection = getCollection(id);
  const subcollection = collection?.subcollections.find((s) => s.id === sub);
  return collection && subcollection ? { collection, subcollection } : null;
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const found = await find(params);
  if (!found) return {};
  const { collection, subcollection } = found;
  const title = `${subcollection.name} · ${collection.name}`;
  const description = subcollection.description || collection.description || undefined;
  return { title, description, openGraph: { title, description } };
}

export default async function SubcollectionPage({ params }: Params) {
  const found = await find(params);
  if (!found) notFound();
  return <CollectionView collection={found.collection} sub={found.subcollection} />;
}
