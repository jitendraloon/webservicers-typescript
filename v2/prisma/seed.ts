import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const db = new PrismaClient();

async function main() {
  const adminEmail = "admin@leancommerce.test";
  const userEmail = "jordan@example.com";

  const adminPass = await bcrypt.hash("Admin12345!", 12);
  const userPass = await bcrypt.hash("User12345!", 12);

  const admin = await db.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: { name: "Ada Admin", email: adminEmail, passwordHash: adminPass, role: "ADMIN" },
  });

  const user = await db.user.upsert({
    where: { email: userEmail },
    update: {},
    create: { name: "Jordan Davis", email: userEmail, passwordHash: userPass, role: "USER" },
  });

  const cat = await db.category.upsert({
    where: { slug: "websites" },
    update: {},
    create: { name: "Websites", slug: "websites", sortOrder: 1 },
  });

  const product = await db.product.upsert({
    where: { slug: "business-website" },
    update: {},
    create: {
      name: "Business Website",
      slug: "business-website",
      description: "A fast, conversion-focused marketing website.",
      status: "ACTIVE",
      featured: true,
      categoryId: cat.id,
    },
  });

  const existingPkgs = await db.productPackage.count({ where: { productId: product.id } });
  if (existingPkgs === 0) {
    await db.productPackage.create({ data: { productId: product.id, name: "Standard", priceCents: 4900n, billingCycle: "MONTHLY", features: ["5 pages", "Contact form"], sortOrder: 1 } });
    await db.productPackage.create({ data: { productId: product.id, name: "Growth", priceCents: 9900n, billingCycle: "MONTHLY", features: ["15 pages", "SEO setup"], isPopular: true, sortOrder: 2 } });
    await db.productPackage.create({ data: { productId: product.id, name: "Enterprise", priceCents: 19900n, billingCycle: "MONTHLY", features: ["Unlimited pages", "Priority support"], sortOrder: 3 } });
  }

  const notifCount = await db.notification.count({ where: { userId: user.id } });
  if (notifCount === 0) {
    await db.notification.create({ data: { userId: user.id, title: "Welcome", body: "Welcome to Lean Commerce Core.", href: "/dashboard" } });
  }

  console.log("Seed complete:", { admin: admin.email, user: user.email, product: product.slug });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());