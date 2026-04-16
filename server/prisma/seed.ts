import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const DEFAULT_CATEGORIES = [
  'Electronics',
  'Jewelry',
  'Furniture',
  'Artwork',
  'Vehicles',
  'Collectibles',
  'Clothing',
  'Tools',
  'Appliances',
  'Other',
];

async function seedCategoriesForUser(userId: string) {
  for (const categoryName of DEFAULT_CATEGORIES) {
    await prisma.category.upsert({
      where: {
        userId_name: {
          userId,
          name: categoryName,
        },
      },
      update: {},
      create: {
        userId,
        name: categoryName,
      },
    });
  }
}

async function main() {
  console.log('Seeding database...');

  // Get all users and seed default categories for each
  const users = await prisma.user.findMany();

  for (const user of users) {
    console.log(`Seeding categories for user: ${user.email}`);
    await seedCategoriesForUser(user.id);
  }

  console.log('Seeding complete!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
