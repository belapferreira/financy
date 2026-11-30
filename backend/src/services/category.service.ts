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

    return prismaClient.$transaction(async db => {
      const [categories, totalCategories, transactionGroups] =
        await Promise.all([
          db.category.findMany({
            where: { userId },
            skip: (page - 1) * pageSize,
            take: pageSize,
            orderBy: [{ title: 'asc' }, { id: 'asc' }],
          }),
          db.category.count({ where: { userId } }),
          db.transaction.groupBy({
            by: ['categoryId'],
            where: { userId, category: { userId } },
            _count: { _all: true },
            _sum: { amount: true },
            orderBy: { _count: { categoryId: 'desc' } },
          }),
        ]);

      const groupsByCategory = new Map(
        transactionGroups.map(group => [group.categoryId, group])
      );
      const totalTransactions = transactionGroups.reduce(
        (total, group) => total + group._count._all,
        0
      );
      const highestCount = transactionGroups[0]?._count._all ?? 0;
      const mostUsedCategory = await db.category.findFirst({
        where: {
          userId,
          id: highestCount
            ? {
                in: transactionGroups
                  .filter(group => group._count._all === highestCount)
                  .map(group => group.categoryId),
              }
            : undefined,
        },
        orderBy: [{ title: 'desc' }, { id: 'desc' }],
        select: { title: true, icon: true },
      });

      const items = categories.map(category => {
        const group = groupsByCategory.get(category.id);
        return {
          ...category,
          transactionsCount: group?._count._all ?? 0,
          transactionsBalance: group?._sum.amount ?? 0,
        };
      });

      return {
        items,
        total: totalCategories,
        totalPages: Math.ceil(totalCategories / pageSize),
        totalTransactions,
        mostUsedCategory: mostUsedCategory && {
          ...mostUsedCategory,
          transactionsCount: highestCount,
        },
      };
    });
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
