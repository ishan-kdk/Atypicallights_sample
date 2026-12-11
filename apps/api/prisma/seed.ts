import "dotenv/config";
import { PrismaClient, RoleName } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const email = (process.env.ADMIN_EMAIL || "admin@atypical-lights.com").toLowerCase();
  const password = process.env.ADMIN_PASSWORD || "ChangeMeNow!123";
  const existing = await prisma.user.findUnique({ where: { email } });
  if (!existing) {
    await prisma.user.create({
      data: { email, name: "Administrator", passwordHash: await bcrypt.hash(password, 12), role: RoleName.SUPER_ADMIN },
    });
  }

  await prisma.siteSettings.upsert({
    where: { id: "main" },
    create: { id: "main", siteName: "ATYPICAL LIGHTS", tagline: "Observations from the natural world.", aboutText: "An independent nature photography practice.", contactEmail: "hello@atypical-lights.com" },
    update: {},
  });

  for (const name of ["Landscape", "Wildlife", "Birds", "Macro", "Forest", "Mountains", "Waterfalls", "Nature details"]) {
    await prisma.category.upsert({
      where: { slug: name.toLowerCase().replace(/\s+/g, "-") },
      create: { name, slug: name.toLower().replace(/[^a-z0]+/g, "-").replace(/(^-|-$)/g, "") },
      update: {},
    });
  }
  console.log(`Seeded administrator ${email}`);
}

main().finally(() => prisma.$disconnect());
