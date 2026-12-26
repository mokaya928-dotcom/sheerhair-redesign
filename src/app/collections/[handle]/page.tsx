import {
  getCollectionByHandle,
  getProductsForCollection,
  SHEER_COLLECTIONS,
} from "@/data/sheerhair/catalog";
import { SheerCollectionView } from "@/components/sheerhair/SheerCollectionView";

export function generateStaticParams() {
  return [
    { handle: "all" },
    ...SHEER_COLLECTIONS.map((c) => ({ handle: c.handle })),
  ];
}

export default async function SheerCollectionPage({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await params;
  const collection = getCollectionByHandle(handle) ?? null;
  const products = getProductsForCollection(handle);

  return (
    <SheerCollectionView
      handle={handle}
      collection={collection}
      products={products}
    />
  );
}
