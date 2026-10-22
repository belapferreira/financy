import {
  Field,
  GraphQLISODateTime,
  InputType,
  registerEnumType,
} from 'type-graphql';

export enum TransactionType {
  income = 'income',
  expense = 'expense',
}

registerEnumType(TransactionType, {
  name: 'TransactionType',
  description: 'The type of the transaction',
});

@InputType()
export class CreateTransactionInput {
  @Field(() => TransactionType)
  type!: TransactionType;

  @Field(() => String)
  description!: string;

  @Field(() => GraphQLISODateTime)
  date!: Date;

  @Field(() => Number)
  amount!: number;

  @Field(() => String)
  category!: string;
}

@InputType()
export class UpdateTransactionInput {
  @Field(() => TransactionType, { nullable: true })
  type?: TransactionType;

  @Field(() => String, { nullable: true })
  description?: string;

  @Field(() => GraphQLISODateTime, { nullable: true })
  date?: Date;

  @Field(() => Number, { nullable: true })
  amount?: number;

  @Field(() => String, { nullable: true })
  category?: string;
}
