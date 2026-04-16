import prisma from '../utils/db.js';

export const DEFAULT_CATEGORIES = [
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

export async function seedCategoriesForUser(userId: string) {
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
