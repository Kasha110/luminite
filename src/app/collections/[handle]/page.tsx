import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { collections, getCollectionByHandle } from "@/data/products";
import { CollectionView } from "@/components/shop/CollectionView";

export const dynamicParams = false;

export function generateStaticParams() {
  return collections.map((c) => ({ handle: c.handle }));
}

export function generateMetadata({
  params,
}: {
  params: { handle: string };
}): Metadata {
  const col = getCollectionByHandle(params.handle);
  if (!col) return { title: "Collection" };
  return {
    title: col.title,
    description: col.description,
  };
}

export default function CollectionPage({
  params,
}: {
  params: { handle: string };
}) {
  const col = getCollectionByHandle(params.handle);
  if (!col) notFound();
  return (
    <CollectionView
      title={col.title}
      description={col.description}
      products={col.products}
    />
  );
}
