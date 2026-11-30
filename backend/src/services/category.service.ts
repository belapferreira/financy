import { prismaClient } from '../../prisma/prisma.js';
import {
  CreateCategoryInput,
  ListCategoriesFilterInput,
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

    return { ...category, transactionsCount: 0 };
  }

  async listCategories(
    userId: string,
    filters: ListCategoriesFilterInput | null
  ) {
    let page = filters?.page ?? 1;
    let pageSize = filters?.pageSize ?? 10;

    if (
      !Number.isInteger(page) ||
      page < 1 ||
      !Number.isInteger(pageSize) ||
      pageSize < 1 ||
      pageSize > 100
    ) {
      page = 1;
      pageSize = 10;
    }

    const [categories, totalCategories, counts, amounts] =
      await prismaClient.$transaction([
        prismaClient.category.findMany({
          where: { userId },
          skip: (page - 1) * pageSize,
          take: pageSize,
          orderBy: [{ title: 'asc' }, { id: 'asc' }],
        }),

        prismaClient.category.count({
          where: { userId },
        }),

        prismaClient.transaction.groupBy({
          by: ['categoryId'],
          where: { userId },
          _count: { _all: true },
        }),

        prismaClient.transaction.groupBy({
          by: ['categoryId'],
          where: { userId },
          _sum: {
            amount: true,
          },
        }),
      ]);

    const countsByCategory = new Map(
      counts.map(count => [count.categoryId, count._count._all])
    );

    const amountsByCategory = new Map(
      amounts.map(amount => [amount.categoryId, amount._sum.amount ?? 0])
    );

    const categoriesWithCounts = categories.map(category => ({
      ...category,
      transactionsCount: countsByCategory.get(category.id) || 0,
      transactionsBalance: amountsByCategory.get(category.id) || 0,
    }));

    return {
      items: categoriesWithCounts,
      total: totalCategories,
      totalPages: Math.ceil(totalCategories / pageSize),
    };
  }

  async listCategoriesOptions(userId: string) {
    const categories = await prismaClient.category.findMany({
      where: { userId },
      orderBy: [{ title: 'asc' }, { id: 'asc' }],
    });

    return categories.map(category => ({
      id: category.id,
      title: category.title,
    }));
  }

  async updateCategory(id: string, data: UpdateCategoryInput, userId: string) {
    const category = await prismaClient.category.findUnique({
      where: { id, userId },
    });

    if (!category) {
      throw new ResourceNotFoundError('Category');
    }

    const { _count, ...updatedCategory } = await prismaClient.category.update({
      where: { id, userId },
      data: {
        title: data.title,
        description: data.description,
        icon: data.icon,
        color: data.color,
      },
      include: {
        _count: { select: { transactions: { where: { userId } } } },
      },
    });

    return { ...updatedCategory, transactionsCount: _count.transactions };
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
