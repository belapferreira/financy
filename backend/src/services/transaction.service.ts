import { prismaClient } from '../../prisma/prisma.js';
import {
  CreateTransactionInput,
  UpdateTransactionInput,
} from '../dtos/input/transaction.input.js';
import { ResourceNotFoundError } from './errors/resource-not-found.js';

export class TransactionService {
  async createTransaction(data: CreateTransactionInput, userId: string) {
    const transaction = await prismaClient.transaction.create({
      data: {
        type: data.type,
        description: data.description,
        date: data.date,
        amount: data.amount,
        category: data.category,
        userId: userId,
      },
    });

    return transaction;
  }

  async listTransactions(userId: string) {
    const transactions = await prismaClient.transaction.findMany({
      where: { userId },
    });

    return transactions;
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

    const updatedTransaction = await prismaClient.transaction.update({
      where: { id, userId },
      data: {
        type: data.type,
        description: data.description,
        date: data.date,
        amount: data.amount,
        category: data.category,
      },
    });

    return updatedTransaction;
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
