import prisma from "@/lib/prisma";
import ShopCatalog from "@/components/ShopCatalog";

export const metadata = {
  title: "Catalog — [Store Name]",
  description:
    "Browse the full catalog of research peptides by category and research focus.",
};

export default async function ProductsPage() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "asc" },
  });

  return <ShopCatalog products={products} />;
}