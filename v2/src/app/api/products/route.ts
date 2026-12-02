import { NextResponse } from "next/server";
import { db } from "@/server/db";
import { jsonSafe } from "@/server/api-helpers";

/** Public: active products with their packages. */
export async function GET() {
  try {
    const products = await db.product.findMany({
      where: { status: "ACTIVE" },
      include: { packages: { orderBy: { sortOrder: "asc" } } },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({
      ok: true,
      products: jsonSafe(
        products.map((p) => ({
          id: p.id,
          categoryId: p.categoryId,
          name: p.name,
          slug: p.slug,
          description: p.description,
          imageUrl: p.imageUrl,
          status: p.status,
          featured: p.featured,
          packages: p.packages.map((pk) => ({
            id: pk.id,
            productId: pk.productId,
            name: pk.name,
            priceCents: Number(pk.priceCents),
            currency: pk.currency,
            billingCycle: pk.billingCycle,
            features: pk.features,
            isPopular: pk.isPopular,
            sortOrder: pk.sortOrder,
          })),
        })),
      ),
    });
  } catch (err) {
    console.error("[products]", err);
    return NextResponse.json({ ok: false, error: "Failed to load products." }, { status: 500 });
  }
}