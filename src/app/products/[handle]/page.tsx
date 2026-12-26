import { notFound } from "next/navigation";
import {
  getProductByHandle,
  SHEER_PRODUCTS,
} from "@/data/sheerhair/catalog";
import { SheerProductDetail } from "@/components/sheerhair/SheerProductDetail";

export function generateStaticParams() {
  return SHEER_PRODUCTS.map((p) => ({ handle: p.handle }));
}

export default async function SheerProductPage({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await params;
  const product = getProductByHandle(handle);
  if (!product) notFound();

  const related = SHEER_PRODUCTS.filter(
    (p) => p.handle !== product.handle && p.category === product.category
  ).slice(0, 4);

  return <SheerProductDetail product={product} related={related} />;
}
