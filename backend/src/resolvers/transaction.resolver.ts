import {
  Arg,
  FieldResolver,
  Mutation,
  Query,
  Resolver,
  Root,
  UseMiddleware,
} from 'type-graphql';

import {
  CreateTransactionInput,
  ListTransactionsFilterInput,
  UpdateTransactionInput,
} from '../dtos/input/transaction.input.js';
import { GraphqlUser } from '../graphql/decorators/user.decorator.js';
import { IsAuth } from '../middleware/auth.middleware.js';
import {
  TransactionModel,
  TransactionPageModel,
  TransactionSummaryModel,
} from '../models/transaction.model.js';
import { UserModel } from '../models/user.model.js';
import { TransactionService } from '../services/transaction.service.js';
import { UserService } from '../services/user.service.js';

@Resolver(() => TransactionModel)
@UseMiddleware(IsAuth)
export class TransactionResolver {
  private transactionService = new TransactionService();
  private userService = new UserService();

  @Mutation(() => TransactionModel)
  async createTransaction(
    @Arg('data', () => CreateTransactionInput) data: CreateTransactionInput,
    @GraphqlUser() user: UserModel
  ): Promise<TransactionModel> {
    return this.transactionService.createTransaction(data, user.id);
  }

  @Query(() => TransactionPageModel)
  async listTransactions(
    @GraphqlUser() user: UserModel,
    @Arg('filters', () => ListTransactionsFilterInput, { nullable: true })
    filters?: ListTransactionsFilterInput | null
  ): Promise<TransactionPageModel> {
    return this.transactionService.listTransactions(user.id, filters ?? null);
  }

  @Query(() => TransactionSummaryModel)
  async getTransactionSummary(
    @GraphqlUser() user: UserModel
  ): Promise<TransactionSummaryModel> {
    return this.transactionService.getTransactionSummary(user.id);
  }

  @Mutation(() => TransactionModel)
  async updateTransaction(
    @Arg('id', () => String) id: string,
    @Arg('data', () => UpdateTransactionInput) data: UpdateTransactionInput,
    @GraphqlUser() user: UserModel
  ): Promise<TransactionModel> {
    return this.transactionService.updateTransaction(id, data, user.id);
  }

  @Mutation(() => Boolean)
  async deleteTransaction(
    @Arg('id', () => String) id: string,
    @GraphqlUser() user: UserModel
  ): Promise<boolean> {
    await this.transactionService.deleteTransaction(id, user.id);
    return true;
  }

  @FieldResolver(() => UserModel)
  async user(@Root() transaction: TransactionModel): Promise<UserModel | null> {
    return this.userService.findUserById(transaction.userId);
  }
}
