import { prismaClient } from '../../prisma/prisma.js';
import {
  CreateTransactionInput,
  ListTransactionsFilterInput,
  UpdateTransactionInput,
} from '../dtos/input/transaction.input.js';
import { Prisma } from '../generated/prisma/client.js';
import { AppError } from './errors/app-errors.js';
import { ResourceNotFoundError } from './errors/resource-not-found.js';

const categoryWithTransactionCount = {
  category: {
    include: {
      _count: { select: { transactions: true } },
    },
  },
} satisfies Prisma.TransactionInclude;

function withCategoryCount(
  transaction: Prisma.TransactionGetPayload<{
    include: typeof categoryWithTransactionCount;
  }>
) {
  const { _count, ...category } = transaction.category;

  return {
    ...transaction,
    category: { ...category, transactionsCount: _count.transactions },
  };
}

export class TransactionService {
  async createTransaction(data: CreateTransactionInput, userId: string) {
    const category = await prismaClient.category.findUnique({
      where: { id: data.categoryId, userId },
    });

    if (!category) {
      throw new ResourceNotFoundError('Category');
    }

    const transaction = await prismaClient.transaction.create({
      data: {
        type: data.type,
        description: data.description,
        date: data.date,
        amount: data.amount,
        categoryId: data.categoryId,
        userId: userId,
      },
      include: categoryWithTransactionCount,
    });

    return withCategoryCount(transaction);
  }

  async listTransactions(
    userId: string,
    filters: ListTransactionsFilterInput | null
  ) {
    let page = filters?.page ?? 1;
    let pageSize = filters?.pageSize ?? 10;

    const dateFrom = filters?.dateFrom;
    const dateTo = filters?.dateTo;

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

    if (dateFrom && dateTo && dateFrom > dateTo) {
      throw new AppError(
        'The start date must be on or before the end date.',
        'BAD_USER_INPUT'
      );
    }

    const where: Prisma.TransactionWhereInput = { userId };

    const search = filters?.search?.trim();

    if (search) {
      where.description = { contains: search };
    }

    if (filters?.type) {
      where.type = filters.type;
    }

    if (filters?.categoryId) {
      where.categoryId = filters.categoryId;
    }

    if (dateFrom || dateTo) {
      where.date = {
        ...(dateFrom && { gte: dateFrom }),
        ...(dateTo && { lte: dateTo }),
      };
    }

    const [transactions, total] = await prismaClient.$transaction([
      prismaClient.transaction.findMany({
        where,
        skip: (page - 1) * pageSize,
        take: pageSize,
        orderBy: [{ date: 'desc' }, { id: 'desc' }],
        include: categoryWithTransactionCount,
      }),

      prismaClient.transaction.count({ where }),
    ]);

    return {
      items: transactions.map(withCategoryCount),
      total,
      totalPages: Math.ceil(total / pageSize),
    };
  }

  async getTransactionSummary(userId: string) {
    const totals = await prismaClient.transaction.groupBy({
      by: ['type'],
      where: { userId },
      _sum: { amount: true },
    });

    const totalIncome =
      totals.find(group => group.type === 'income')?._sum.amount ?? 0;

    const totalExpenses =
      totals.find(group => group.type === 'expense')?._sum.amount ?? 0;

    const totalBalance = totalIncome - totalExpenses;

    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();

    const startOfMonth = new Date(year, month, 1);
    const startOfNextMonth = new Date(year, month + 1, 1);
    const monthlyDates = { gte: startOfMonth, lt: startOfNextMonth };

    const currentMonthlyIncome = await prismaClient.transaction.aggregate({
      where: {
        userId,
        type: 'income',
        date: monthlyDates,
      },
      _sum: { amount: true },
    });

    const currentMonthlyExpenses = await prismaClient.transaction.aggregate({
      where: {
        userId,
        type: 'expense',
        date: monthlyDates,
      },
      _sum: { amount: true },
    });

    return {
      totalBalance,
      currentMonthlyIncome: currentMonthlyIncome._sum.amount ?? 0,
      currentMonthlyExpenses: currentMonthlyExpenses._sum.amount ?? 0,
    };
  }

  async updateTransaction(
    id: string,
    data: UpdateTransactionInput,
    userId: string
  ) {
    const transaction = await prismaClient.transaction.findUnique({
      where: { id, userId },
    });

    if (!transaction) {
      throw new ResourceNotFoundError('Transaction');
    }

    if (data.categoryId && data.categoryId !== transaction.categoryId) {
      const category = await prismaClient.category.findUnique({
        where: { id: data.categoryId, userId },
      });

      if (!category) {
        throw new ResourceNotFoundError('Category');
      }
    }

    const updatedTransaction = await prismaClient.transaction.update({
      where: { id, userId },
      data: {
        type: data.type,
        description: data.description,
        date: data.date,
        amount: data.amount,
        categoryId: data.categoryId,
      },
      include: categoryWithTransactionCount,
    });

    return withCategoryCount(updatedTransaction);
  }

  async deleteTransaction(id: string, userId: string) {
    const transaction = await prismaClient.transaction.findUnique({
      where: { id, userId },
    });

    if (!transaction) {
      throw new ResourceNotFoundError('Transaction');
    }

    await prismaClient.transaction.delete({
      where: { id, userId },
    });

    return true;
  }
}
