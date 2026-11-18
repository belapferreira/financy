import { prismaClient } from '../../prisma/prisma.js';
import {
  CreateCategoryInput,
  UpdateCategoryInput,
} from '../dtos/input/category.input.js';
import { ResourceNotFoundError } from './errors/resource-not-found.js';

export class CategoryService {
  async createCategory(data: CreateCategoryInput, userId: string) {
    const category = await prismaClient.category.create({
      data: {
        title: data.title,
        description: data.description,
        icon: data.icon,
        color: data.color,
        userId: userId,
      },
    });

    return category;
  }

  async listCategories(userId: string) {
    const [categories, counts] = await Promise.all([
      prismaClient.category.findMany({
        where: { userId },
      }),
      prismaClient.transaction.groupBy({
        by: ['categoryId'],
        where: { userId },
        _count: { _all: true },
      }),
    ]);

    const countsByCategory = new Map(
      counts.map(count => [count.categoryId, count._count._all])
    );

    const categoriesWithCounts = categories.map(category => ({
      ...category,
      transactionsCount: countsByCategory.get(category.id) || 0,
    }));

    return categoriesWithCounts;
  }

  async updateCategory(id: string, data: UpdateCategoryInput, userId: string) {
    const category = await prismaClient.category.findUnique({
      where: { id, userId },
    });

    if (!category) {
      throw new ResourceNotFoundError('Category');
    }

    const updatedCategory = await prismaClient.category.update({
      where: { id, userId },
      data: {
        title: data.title,
        description: data.description,
        icon: data.icon,
        color: data.color,
      },
    });

    return updatedCategory;
  }

  async deleteCategory(id: string, userId: string) {
    const category = await prismaClient.category.findUnique({
      where: { id, userId },
    });

    if (!category) {
      throw new ResourceNotFoundError('Category');
    }

    await prismaClient.category.delete({
      where: { id, userId },
    });

    return true;
  }
}
