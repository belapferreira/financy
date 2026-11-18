import { Field, GraphQLISODateTime, ID, Int, ObjectType } from 'type-graphql';

import { CategoryModel } from './category.model.js';
import { UserModel } from './user.model.js';

@ObjectType()
export class TransactionModel {
  @Field(() => ID)
  id!: string;

  @Field(() => String)
  type!: string;

  @Field(() => String)
  description!: string;

  @Field(() => GraphQLISODateTime)
  date!: Date;

  @Field(() => Number)
  amount!: number;

  @Field(() => CategoryModel)
  category?: CategoryModel;

  @Field(() => String)
  categoryId!: string;

  @Field(() => UserModel, { nullable: true })
  user?: UserModel;

  @Field(() => String)
  userId!: string;

  @Field(() => GraphQLISODateTime)
  createdAt!: Date;
}

@ObjectType()
export class TransactionPageModel {
  @Field(() => [TransactionModel])
  items!: TransactionModel[];

  @Field(() => Int)
  total!: number;

  @Field(() => Int)
  totalPages!: number;
}
