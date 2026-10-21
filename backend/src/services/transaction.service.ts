import { prismaClient } from '../../prisma/prisma.js';
import { CreateTransactionInput } from '../dtos/input/transaction.input.js';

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
}
