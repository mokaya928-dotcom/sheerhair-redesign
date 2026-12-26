import {
  getCollectionByHandle,
  getProductsForCollection,
} from "@/data/sheerhair/catalog";
import { SheerCollectionView } from "@/components/sheerhair/SheerCollectionView";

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
