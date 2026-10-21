import { prismaClient } from '../../prisma/prisma.js';
import {
  CreateTransactionInput,
  UpdateTransactionInput,
} from '../dtos/input/transaction.input.js';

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

  async updateTransaction(
    id: string,
    data: UpdateTransactionInput,
    userId: string
  ) {
    const transaction = await prismaClient.transaction.findUnique({
      where: { id, userId },
    });

    if (!transaction) {
      throw new Error('Transaction not found');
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
}
